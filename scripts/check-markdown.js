import fs from 'node:fs';
import path from 'node:path';

const CONTENT_DIR = 'src/content/writing';
const FIX_MODE = process.argv.includes('--fix');

const REQUIRED_FRONTMATTER = [
  'title',
  'description',
  'date',
  'category',
];

const errors = [];
const warnings = [];

let fixedFiles = 0;
let checkedFiles = 0;

// --------------------------------------------------
// Reporting
// --------------------------------------------------

function report(collection, file, line, rule, message) {
  const location = line ? `${file}:${line}` : file;
  collection.push(`${location}  ${rule}: ${message}`);
}

// --------------------------------------------------
// Markdown helpers
// --------------------------------------------------

function isBlank(line) {
  return line.trim() === '';
}

function isAtxHeading(line) {
  return /^ {0,3}#{1,6}(?:[ \t]+|$)/.test(line);
}

function getFence(line) {
  return line.match(/^\s{0,3}(`{3,}|~{3,})/);
}

function stripInlineCode(text) {
  return text.replace(/(`+).*?\1/g, '');
}

function headingSlug(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function isSetextUnderline(line) {
  return /^ {0,3}(=+|-+)\s*$/.test(line);
}

function setextLevel(line) {
  return line.trim().startsWith('=') ? 1 : 2;
}

function isStandaloneEmphasis(line) {
  return /^ {0,3}(?:\*\*.+\*\*|__.+__|\*[^*]+\*|_[^_]+_)\s*$/.test(line);
}

// --------------------------------------------------
// Frontmatter detection
// --------------------------------------------------

function getFrontmatterRange(lines) {
  const firstContentLine = lines.findIndex(
    (line) => !isBlank(line),
  );

  if (
    firstContentLine === -1 ||
    lines[firstContentLine].trim() !== '---'
  ) {
    return null;
  }

  for (let i = firstContentLine + 1; i < lines.length; i++) {
    if (lines[i].trim() === '---' || lines[i].trim() === '...') {
      return {
        start: firstContentLine,
        end: i,
      };
    }
  }

  return {
    start: firstContentLine,
    end: null,
  };
}

// --------------------------------------------------
// Safe formatting
// --------------------------------------------------

function formatContent(original) {
  let content = original
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n');

  let lines = content.split('\n');

  const frontmatter = getFrontmatterRange(lines);

  // Preserve the frontmatter exactly.
  const frontmatterStart = frontmatter?.start ?? -1;
  const frontmatterEnd = frontmatter?.end ?? -1;

  // First pass: convert simple Setext headings to ATX.
  let fence = null;

  for (let i = 0; i < lines.length; i++) {
    if (
      frontmatter &&
      i >= frontmatter.start &&
      (frontmatter.end === null || i <= frontmatter.end)
    ) {
      continue;
    }

    const fenceMatch = getFence(lines[i]);

    if (fenceMatch) {
      const marker = fenceMatch[1];

      if (!fence) {
        fence = {
          character: marker[0],
          length: marker.length,
        };
      } else if (
        marker[0] === fence.character &&
        marker.length >= fence.length &&
        new RegExp(
          `^\\s{0,3}${marker[0]}{${fence.length},}\\s*$`,
        ).test(lines[i])
      ) {
        fence = null;
      }

      continue;
    }

    if (fence) {
      continue;
    }

    if (
      isSetextUnderline(lines[i]) &&
      i > 0 &&
      !isBlank(lines[i - 1]) &&
      !isAtxHeading(lines[i - 1]) &&
      !/^ {0,3}(?:[-*+]|\d+[.)])\s/.test(lines[i - 1])
    ) {
      const level = setextLevel(lines[i]);
      const previous = lines[i - 1].trim();

      lines[i - 1] = `${'#'.repeat(level)} ${previous}`;
      lines.splice(i, 1);
      i--;
    }
  }

  // Second pass: normalize whitespace outside frontmatter
  // and fenced code blocks.
  const output = [];
  fence = null;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    if (
      frontmatter &&
      i >= frontmatter.start &&
      (frontmatter.end === null || i <= frontmatter.end)
    ) {
      output.push(line);
      continue;
    }

    const fenceMatch = getFence(line);

    if (fenceMatch) {
      const marker = fenceMatch[1];

      if (!fence) {
        fence = {
          character: marker[0],
          length: marker.length,
        };
      } else if (
        marker[0] === fence.character &&
        marker.length >= fence.length &&
        new RegExp(
          `^\\s{0,3}${marker[0]}{${fence.length},}\\s*$`,
        ).test(line)
      ) {
        fence = null;
      }

      output.push(line);
      continue;
    }

    if (fence) {
      output.push(line);
      continue;
    }

    // Remove trailing whitespace.
    line = line.replace(/[ \t]+$/, '');

    // MD012: collapse consecutive blank lines.
    if (isBlank(line) && output.length && isBlank(output.at(-1))) {
      continue;
    }

    // MD022: blank line before headings.
    if (
      isAtxHeading(line) &&
      output.length > 0 &&
      !isBlank(output.at(-1))
    ) {
      output.push('');
    }

    output.push(line);

    // MD022: blank line after headings.
    if (
      isAtxHeading(line) &&
      i + 1 < lines.length &&
      !isBlank(lines[i + 1])
    ) {
      output.push('');
    }
  }

  // Exactly one final newline.
  content = output.join('\n').replace(/\n*$/, '\n');

  return content;
}

// --------------------------------------------------
// File checker
// --------------------------------------------------

function checkFile(file) {
  const original = fs.readFileSync(file, 'utf8');

  const content = FIX_MODE
    ? formatContent(original)
    : original;

  if (FIX_MODE && content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    fixedFiles++;
  }

  const lines = content.replace(/\r\n?/g, '\n').split('\n');
  const frontmatter = getFrontmatterRange(lines);

  const hasFrontmatter = frontmatter !== null;
  const frontmatterFields = new Set();

  let inFrontmatter = false;
  let frontmatterClosed = !hasFrontmatter;
  let fence = null;
  let previousHeadingLevel = 0;
  let previousMeaningfulLine = '';

  const seenHeadings = new Map();

  // File-level checks.
  if (original.startsWith('\uFEFF')) {
    report(errors, file, 1, 'MD004', 'UTF-8 BOM detected.');
  }

  if (original.includes('\r')) {
    report(errors, file, 1, 'MD005', 'Use Unix line endings (LF).');
  }

  if (!hasFrontmatter) {
    report(errors, file, 1, 'MD006', 'Missing YAML frontmatter.');
  } else if (frontmatter.end === null) {
    report(
      errors,
      file,
      frontmatter.start + 1,
      'MD007',
      'Frontmatter is not closed with ---.',
    );
  } else {
    inFrontmatter = true;
  }

  // ------------------------------------------------
  // Scan lines
  // ------------------------------------------------

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNumber = i + 1;

    // Frontmatter.
    if (inFrontmatter) {
      if (i === frontmatter.end) {
        inFrontmatter = false;
        frontmatterClosed = true;
        continue;
      }

      const field = line.match(/^([a-zA-Z][\w-]*):/);

      if (field) {
        frontmatterFields.add(field[1]);
      }

      continue;
    }

    // Ignore blank lines before frontmatter.
    if (
      hasFrontmatter &&
      i < frontmatter.start
    ) {
      continue;
    }

    // Fenced code blocks.
    const fenceMatch = getFence(line);

    if (fenceMatch) {
      const marker = fenceMatch[1];

      if (!fence) {
        fence = {
          character: marker[0],
          length: marker.length,
          line: lineNumber,
        };
      } else if (
        marker[0] === fence.character &&
        marker.length >= fence.length &&
        new RegExp(
          `^\\s{0,3}${marker[0]}{${fence.length},}\\s*$`,
        ).test(line)
      ) {
        fence = null;
      }

      previousMeaningfulLine = '';
      continue;
    }

    if (fence) {
      continue;
    }

    // MD012: multiple blank lines.
    if (
      isBlank(line) &&
      i > 0 &&
      isBlank(lines[i - 1])
    ) {
      report(
        errors,
        file,
        lineNumber,
        'MD012',
        'Multiple consecutive blank lines.',
      );
    }

    // MD022: blank lines around headings.
    if (isAtxHeading(line)) {
      if (i > 0 && !isBlank(lines[i - 1])) {
        report(
          errors,
          file,
          lineNumber,
          'MD022',
          'Missing blank line above heading.',
        );
      }

      if (i + 1 < lines.length && !isBlank(lines[i + 1])) {
        report(
          errors,
          file,
          lineNumber,
          'MD022',
          'Missing blank line below heading.',
        );
      }
    }

    // MD003: Setext headings are not allowed.
    if (isSetextUnderline(line) && previousMeaningfulLine) {
      report(
        errors,
        file,
        lineNumber,
        'MD003',
        'Use ATX heading style (# Heading).',
      );
    }

    // Whitespace.
    if (/[ \t]+$/.test(line)) {
      report(
        errors,
        file,
        lineNumber,
        'MD009',
        'Trailing whitespace.',
      );
    }

    if (line.includes('\t')) {
      report(
        errors,
        file,
        lineNumber,
        'MD010',
        'Tab character found.',
      );
    }

    // Empty headings.
    if (/^ {0,3}#{1,6}\s*$/.test(line)) {
      report(
        errors,
        file,
        lineNumber,
        'MD018',
        'Empty heading.',
      );
    }

    // ATX headings.
    const heading = line.match(
      /^ {0,3}(#{1,6})[ \t]+(.+?)\s*#*\s*$/,
    );

    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const slug = headingSlug(text);

      if (
        previousHeadingLevel &&
        level > previousHeadingLevel + 1
      ) {
        report(
          warnings,
          file,
          lineNumber,
          'MD001',
          `Heading level skipped (H${previousHeadingLevel} to H${level}).`,
        );
      }

      previousHeadingLevel = level;

      if (seenHeadings.has(slug)) {
        report(
          warnings,
          file,
          lineNumber,
          'MD024',
          `Duplicate heading "${text}" (first seen on line ${seenHeadings.get(slug)}).`,
        );
      } else {
        seenHeadings.set(slug, lineNumber);
      }
    }

    // MD036: emphasis used as a heading.
    if (isStandaloneEmphasis(line)) {
      report(
        warnings,
        file,
        lineNumber,
        'MD036',
        'Consider using a Markdown heading instead of standalone emphasis.',
      );
    }

    // Ignore inline code when checking links.
    const markdown = stripInlineCode(line);

    // Images.
    const imagePattern = /!\[([^\]]*)\]\(([^)]*)\)/g;

    for (const match of markdown.matchAll(imagePattern)) {
      const alt = match[1].trim();
      const destination = match[2].trim();

      if (!alt) {
        report(
          errors,
          file,
          lineNumber,
          'MD045',
          'Image is missing alt text.',
        );
      }

      if (!destination) {
        report(
          errors,
          file,
          lineNumber,
          'MD046',
          'Image has an empty destination.',
        );
      }
    }

    // Links.
    const linkPattern = /(?<!!)\[([^\]]*)\]\(([^)]*)\)/g;

    for (const match of markdown.matchAll(linkPattern)) {
      const label = match[1].trim();
      const destination = match[2].trim();

      if (!label) {
        report(
          errors,
          file,
          lineNumber,
          'MD042',
          'Link has empty text.',
        );
      }

      if (!destination) {
        report(
          errors,
          file,
          lineNumber,
          'MD039',
          'Link has an empty destination.',
        );
      }

      if (/^(click here|here|read more|more)$/i.test(label)) {
        report(
          warnings,
          file,
          lineNumber,
          'MD059',
          `Link text "${label}" is not descriptive.`,
        );
      }
    }

    if (line.trim()) {
      previousMeaningfulLine = line.trim();
    }
  }

  // ------------------------------------------------
  // Frontmatter validation
  // ------------------------------------------------

  if (hasFrontmatter && frontmatterClosed) {
    for (const field of REQUIRED_FRONTMATTER) {
      if (!frontmatterFields.has(field)) {
        report(
          errors,
          file,
          frontmatter.start + 1,
          'MD008',
          `Missing frontmatter field "${field}".`,
        );
      }
    }
  }

  // ------------------------------------------------
  // End-of-file checks
  // ------------------------------------------------

  if (fence) {
    report(
      errors,
      file,
      fence.line,
      'MD040',
      'Code fence is not closed.',
    );
  }

  if (!content.endsWith('\n')) {
    report(
      errors,
      file,
      lines.length,
      'MD047',
      'Missing final newline.',
    );
  }

  checkedFiles++;
}

// --------------------------------------------------
// File discovery
// --------------------------------------------------

function findMarkdownFiles(directory) {
  return fs.readdirSync(directory, {
    withFileTypes: true,
  }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return findMarkdownFiles(fullPath);
    }

    return entry.isFile() && entry.name.endsWith('.md')
      ? [fullPath]
      : [];
  });
}

// --------------------------------------------------
// Main
// --------------------------------------------------

function main() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error(
      `Content directory not found: ${CONTENT_DIR}`,
    );
    process.exit(1);
  }

  const files = findMarkdownFiles(CONTENT_DIR);

  if (files.length === 0) {
    console.error('No Markdown files found.');
    process.exit(1);
  }

  for (const file of files) {
    checkFile(file);
  }

  console.log('\nGLAUKE MARKDOWN PREFLIGHT');
  console.log('=========================\n');

  console.log(`Files scanned: ${checkedFiles}`);

  if (FIX_MODE) {
    console.log(`Files formatted: ${fixedFiles}`);
  }

  if (warnings.length > 0) {
    console.log('\nWARNINGS');

    for (const warning of warnings) {
      console.log(`  WARN  ${warning}`);
    }
  }

  if (errors.length > 0) {
    console.log('\nERRORS');

    for (const error of errors) {
      console.log(`  ERROR ${error}`);
    }

    console.log(
      `\n${errors.length} error(s), ${warnings.length} warning(s).`,
    );

    process.exit(1);
  }

  console.log(
    `\nPassed with ${warnings.length} warning(s).`,
  );
}

main();


import fs from 'node:fs';
import path from 'node:path';

const CONTENT_DIR = 'src/content/writing';

const errors = [];

function checkFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);

  // UTF-8 BOM
  if (content.startsWith('\uFEFF')) {
    errors.push(`${file}: UTF-8 BOM detected`);
  }

  // Missing final newline
  if (content.length > 0 && !content.endsWith('\n')) {
    errors.push(`${file}: Missing final newline`);
  }

  // Check individual lines
  lines.forEach((line, index) => {
    const lineNumber = index + 1;

    if (/[ \t]+$/.test(line)) {
      errors.push(`${file}:${lineNumber}: Trailing whitespace`);
    }

    if (line.includes('\t')) {
      errors.push(`${file}:${lineNumber}: Tab character`);
    }

    if (/^#{1,6}\s*$/.test(line)) {
      errors.push(`${file}:${lineNumber}: Empty heading`);
    }
  });

  // Empty Markdown links
  if (/\[[^\]]+\]\(\s*\)/.test(content)) {
    errors.push(`${file}: Empty Markdown link destination`);
  }

  // Empty image destinations
  if (/!\[[^\]]*\]\(\s*\)/.test(content)) {
    errors.push(`${file}: Empty image destination`);
  }
}

function findMarkdownFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const fullPath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        return findMarkdownFiles(fullPath);
      }

      return entry.isFile() && entry.name.endsWith('.md')
        ? [fullPath]
        : [];
    });
}

function main() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error(`Content directory not found: ${CONTENT_DIR}`);
    process.exit(1);
  }

  const files = findMarkdownFiles(CONTENT_DIR);

  if (files.length === 0) {
    console.error('No Markdown files found.');
    process.exit(1);
  }

  files.forEach(checkFile);

  if (errors.length > 0) {
    console.error('\nMARKDOWN CHECK FAILED\n');

    errors.forEach((error) => {
      console.error(`  ERROR: ${error}`);
    });

    process.exit(1);
  }

  console.log(`Markdown checks passed (${files.length} files).`);
}

main();

import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const srcDir = path.join(rootDir, 'src');
const storyFilePattern = /\.stories\.(?:[cm]?[jt]sx?)$/;

const walk = (dir) => {
  const entries = readdirSync(dir);
  const files = [];

  for (const entry of entries) {
    const absolutePath = path.join(dir, entry);
    const stats = statSync(absolutePath);

    if (stats.isDirectory()) {
      files.push(...walk(absolutePath));
      continue;
    }

    if (storyFilePattern.test(entry)) {
      files.push(absolutePath);
    }
  }

  return files;
};

const toRelativePath = (absolutePath) => path.relative(rootDir, absolutePath);

let storyFiles = [];
try {
  storyFiles = walk(srcDir);
} catch {
  console.error('Unable to scan src/ for story files.');
  process.exit(1);
}

if (storyFiles.length === 0) {
  console.error('No story files found under src/.');
  process.exit(1);
}

const violations = [];
const requiredRawStories = [{ name: 'RawRender' }];

for (const storyFile of storyFiles) {
  const source = readFileSync(storyFile, 'utf8');

  for (const requiredStory of requiredRawStories) {
    const exportPattern = new RegExp(
      `export\\s+const\\s+${requiredStory.name}\\b[\\s\\S]*?=\\s*{[\\s\\S]*?};`,
    );
    const storyExport = source.match(exportPattern);

    if (!storyExport) {
      violations.push({
        file: toRelativePath(storyFile),
        reason: `missing \`${requiredStory.name}\` story export`,
      });
      continue;
    }

    const storyCode = storyExport[0];
    const hasFullscreenLayout = /layout\s*:\s*['"]fullscreen['"]/.test(storyCode);
    if (!hasFullscreenLayout) {
      violations.push({
        file: toRelativePath(storyFile),
        reason: `\`${requiredStory.name}\` must set \`parameters.layout\` to \`fullscreen\``,
      });
    }

  }
}

if (violations.length > 0) {
  console.error('Story raw-render verification failed:');

  for (const violation of violations) {
    console.error(`- ${violation.file}: ${violation.reason}`);
  }

  process.exit(1);
}

console.log(`Verified raw stories in ${storyFiles.length} story file(s).`);

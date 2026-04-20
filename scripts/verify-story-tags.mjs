import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const rootDir = process.cwd();
const srcDir = path.join(rootDir, 'src');
const storyFilePattern = /\.stories\.(?:[cm]?[jt]sx?)$/;

const allowedTags = new Set([
  'autodocs',
  'new',
  'beta',
  'deprecated',
  'outdated',
  'danger',
  'stylish',
  'code-only',
]);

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

const parseFile = (filePath) => {
  const source = readFileSync(filePath, 'utf8');
  return ts.createSourceFile(
    filePath,
    source,
    ts.ScriptTarget.Latest,
    true,
    filePath.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
};

const unwrapMetaObject = (initializer) => {
  if (!initializer) {
    return undefined;
  }

  if (ts.isObjectLiteralExpression(initializer)) {
    return initializer;
  }

  if (ts.isSatisfiesExpression(initializer) && ts.isObjectLiteralExpression(initializer.expression)) {
    return initializer.expression;
  }

  if (ts.isAsExpression(initializer) && ts.isObjectLiteralExpression(initializer.expression)) {
    return initializer.expression;
  }

  return undefined;
};

const getMetaObject = (sourceFile) => {
  for (const statement of sourceFile.statements) {
    if (!ts.isVariableStatement(statement)) {
      continue;
    }

    for (const declaration of statement.declarationList.declarations) {
      if (!ts.isIdentifier(declaration.name) || declaration.name.text !== 'meta') {
        continue;
      }

      const metaObject = unwrapMetaObject(declaration.initializer);
      if (metaObject) {
        return metaObject;
      }
    }
  }

  return undefined;
};

const getTagsProperty = (metaObject) => {
  for (const property of metaObject.properties) {
    if (!ts.isPropertyAssignment(property)) {
      continue;
    }

    const name = property.name;
    if (!name) {
      continue;
    }

    if (ts.isIdentifier(name) && name.text === 'tags') {
      return property;
    }

    if (ts.isStringLiteral(name) && name.text === 'tags') {
      return property;
    }
  }

  return undefined;
};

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

for (const storyFile of storyFiles) {
  const sourceFile = parseFile(storyFile);
  const metaObject = getMetaObject(sourceFile);

  if (!metaObject) {
    continue;
  }

  const tagsProperty = getTagsProperty(metaObject);
  if (!tagsProperty) {
    continue;
  }

  if (!ts.isArrayLiteralExpression(tagsProperty.initializer)) {
    violations.push({
      file: toRelativePath(storyFile),
      reason: '`meta.tags` must be an array literal of string tags',
    });
    continue;
  }

  for (const element of tagsProperty.initializer.elements) {
    if (!ts.isStringLiteral(element)) {
      violations.push({
        file: toRelativePath(storyFile),
        reason: '`meta.tags` must contain only string literal tags',
      });
      continue;
    }

    if (!allowedTags.has(element.text)) {
      violations.push({
        file: toRelativePath(storyFile),
        reason: `unsupported tag \`${element.text}\` in \`meta.tags\``,
      });
    }
  }
}

if (violations.length > 0) {
  console.error('Story tag verification failed:');

  for (const violation of violations) {
    console.error(`- ${violation.file}: ${violation.reason}`);
  }

  console.error('\nAllowed tags:');
  for (const tag of allowedTags) {
    console.error(`- ${tag}`);
  }

  process.exit(1);
}

console.log(`Verified story tags in ${storyFiles.length} story file(s).`);

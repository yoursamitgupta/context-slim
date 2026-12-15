/**
 * Extracts semantic interface signatures from Rust (.rs) source code.
 * Preserves doc comments (///, //!), attributes (#[...]), use/mod/type/const,
 * structs, enums, traits, impl headers, and fn signatures while condensing fn bodies.
 */

export function slimRust(sourceCode) {
  if (!sourceCode || typeof sourceCode !== 'string') {
    return '';
  }

  const lines = sourceCode.split('\n');
  const output = [];
  let inBlockComment = false;
  let braceDepth = 0;
  let skipUntilBraceDepth = null;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('/*')) {
      inBlockComment = true;
      output.push(rawLine);
      if (trimmed.includes('*/') && !trimmed.endsWith('/*')) {
        inBlockComment = false;
      }
      continue;
    }
    if (inBlockComment) {
      output.push(rawLine);
      if (trimmed.includes('*/')) {
        inBlockComment = false;
      }
      continue;
    }

    if (trimmed.startsWith('///') || trimmed.startsWith('//!') || trimmed.startsWith('#[')) {
      output.push(rawLine);
      continue;
    }

    const openBraces = (rawLine.match(/\{/g) || []).length;
    const closeBraces = (rawLine.match(/\}/g) || []).length;

    if (skipUntilBraceDepth !== null) {
      braceDepth += openBraces - closeBraces;
      if (braceDepth <= skipUntilBraceDepth) {
        skipUntilBraceDepth = null;
      }
      continue;
    }

    const isFnDecl = /^(pub(\([^)]*\))?\s+)?(async\s+)?(unsafe\s+)?(const\s+)?(extern\s+"[^"]+"\s+)?fn\s+\w+/.test(trimmed);

    if (isFnDecl && openBraces > 0) {
      const braceIndex = rawLine.indexOf('{');
      const signature = rawLine.slice(0, braceIndex).trimEnd();
      output.push(`${signature} { /* implementation truncated */ }`);
      if (openBraces > closeBraces) {
        skipUntilBraceDepth = braceDepth;
        braceDepth += openBraces - closeBraces;
      }
      continue;
    }

    if (
      trimmed === '' ||
      trimmed === '}' ||
      trimmed === '};' ||
      /^(pub(\([^)]*\))?\s+)?(use|mod|type|const|static|struct|enum|trait|impl)\b/.test(trimmed) ||
      isFnDecl ||
      braceDepth > 0
    ) {
      output.push(rawLine);
    }

    braceDepth += openBraces - closeBraces;
  }

  return output.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

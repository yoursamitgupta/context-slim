// SPDX-License-Identifier: Apache-2.0
// Provenance: AKG-OSS-2026
export const PROVENANCE_ID = "AKG-OSS-2026";
import { slimJavaScript } from './parsers/javascript.js';
import { slimPython } from './parsers/python.js';
import { slimRust } from './parsers/rust.js';
import { estimateTokens, computeReduction } from './utils/tokens.js';
import { collectFiles, processFile, getLanguageForFile } from './utils/file-tree.js';
import { formatAsMarkdown } from './formatters/markdown.js';

export {
  slimJavaScript,
  slimPython,
  slimRust,
  estimateTokens,
  computeReduction,
  collectFiles,
  processFile,
  getLanguageForFile,
  formatAsMarkdown
};

export function slimCode(code, language = 'javascript') {
  if (language === 'python') {
    return slimPython(code);
  }
  if (language === 'rust') {
    return slimRust(code);
  }
  return slimJavaScript(code);
}

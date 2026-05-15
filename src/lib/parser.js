/**
 * Parser Module - src/lib/parser.js
 * Parses markdown files with frontmatter and converts to HTML
 */

import { readFileSync } from 'fs';
import matter from 'gray-matter';
import { marked } from 'marked';
import logger from './logger.js';

/**
 * Parse a markdown file and extract frontmatter + content
 * @param {string} filePath - Absolute path to markdown file
 * @returns {Object} { data: frontmatter, content: html, raw: markdown }
 */
export function parseMarkdown(filePath) {
  try {
    // Read file
    const fileContent = readFileSync(filePath, 'utf8');

    // Extract frontmatter and markdown
    const { data, content } = matter(fileContent);

    // Convert markdown to HTML
    const html = marked(content);

    logger.debug(`Parsed: ${filePath}`);

    return {
      data,
      content: html,
      raw: content
    };
  } catch (error) {
    logger.error(`Failed to parse ${filePath}: ${error.message}`);
    throw error;
  }
}

/**
 * Validate required frontmatter fields
 * @param {Object} data - Frontmatter data
 * @param {string[]} requiredFields - Required field names
 * @returns {boolean} True if valid
 */
export function validateMetadata(data, requiredFields = ['title']) {
  const missing = requiredFields.filter(field => !data[field]);

  if (missing.length > 0) {
    logger.warn(`Missing required fields: ${missing.join(', ')}`);
    return false;
  }

  return true;
}

/**
 * Process multiple markdown files
 * @param {string[]} filePaths - Array of file paths
 * @returns {Object[]} Array of parsed files
 */
export function parseMultiple(filePaths) {
  return filePaths.map(filePath => {
    try {
      return parseMarkdown(filePath);
    } catch (error) {
      logger.error(`Skipping file due to error: ${filePath}`);
      return null;
    }
  }).filter(Boolean); // Remove null entries
}

export default {
  parseMarkdown,
  validateMetadata,
  parseMultiple
};

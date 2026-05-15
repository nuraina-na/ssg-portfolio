/**
 * File System Module - src/lib/fileSystem.js
 * Handle file I/O operations: reading, writing, copying, cleaning
 */

import fse from 'fs-extra';
import { writeFileSync, readdirSync } from 'fs';
import path from 'path';
import logger from './logger.js';

const { ensureDirSync, copySync, removeSync } = fse;

/**
 * Ensure output directory exists and is empty
 * @param {string} outputDir - Path to output directory
 */
export function cleanOutput(outputDir) {
  try {
    removeSync(outputDir);
    ensureDirSync(outputDir);
    logger.success(`Cleaned output directory: ${outputDir}`);
  } catch (error) {
    logger.error(`Failed to clean output: ${error.message}`);
    throw error;
  }
}

/**
 * Create a directory if it doesn't exist
 * @param {string} dirPath - Directory path
 */
export function ensureDir(dirPath) {
  try {
    ensureDirSync(dirPath);
  } catch (error) {
    logger.error(`Failed to create directory ${dirPath}: ${error.message}`);
    throw error;
  }
}

/**
 * Write HTML content to file
 * @param {string} filePath - Absolute file path
 * @param {string} content - HTML content to write
 */
export function writeFile(filePath, content) {
  try {
    // Ensure parent directory exists
    const dir = path.dirname(filePath);
    ensureDirSync(dir);

    // Write file
    writeFileSync(filePath, content, 'utf8');
    logger.debug(`Wrote: ${filePath}`);
  } catch (error) {
    logger.error(`Failed to write ${filePath}: ${error.message}`);
    throw error;
  }
}

/**
 * Write multiple files
 * @param {Object[]} files - Array of { path, content }
 */
export function writeMultiple(files) {
  let count = 0;
  files.forEach(({ path: filePath, content }) => {
    writeFile(filePath, content);
    count++;
  });
  logger.success(`Wrote ${count} files`);
}

/**
 * Copy images from source to output directory
 * @param {string} sourceDir - Source images directory
 * @param {string} outputDir - Output images directory
 */
export function copyImages(sourceDir, outputDir) {
  try {
    // Check if source exists
    try {
      readdirSync(sourceDir);
    } catch {
      logger.warn(`No images directory found at ${sourceDir}`);
      return;
    }

    // Copy entire images directory
    copySync(sourceDir, outputDir);
    logger.success(`Copied images: ${sourceDir} → ${outputDir}`);
  } catch (error) {
    logger.error(`Failed to copy images: ${error.message}`);
    throw error;
  }
}

/**
 * Copy static assets (CSS, JS, fonts, etc.)
 * @param {string} sourceDir - Source static directory
 * @param {string} outputDir - Output directory
 */
export function copyStatic(sourceDir, outputDir) {
  try {
    // Check if source exists
    try {
      readdirSync(sourceDir);
    } catch {
      logger.warn(`No static directory found at ${sourceDir}`);
      return;
    }

    // Copy all files from static to output root
    copySync(sourceDir, outputDir);
    logger.success(`Copied static assets: ${sourceDir} → ${outputDir}`);
  } catch (error) {
    logger.error(`Failed to copy static assets: ${error.message}`);
    throw error;
  }
}

/**
 * Get all markdown files from a directory recursively
 * @param {string} dir - Directory to search
 * @returns {string[]} Array of file paths
 */
export function findMarkdownFiles(dir) {
  const files = [];

  function walkDir(currentPath) {
    try {
      const entries = readdirSync(currentPath, { withFileTypes: true });
      
      entries.forEach(entry => {
        const fullPath = path.join(currentPath, entry.name);
        
        if (entry.isDirectory()) {
          // Skip hidden directories
          if (!entry.name.startsWith('.')) {
            walkDir(fullPath);
          }
        } else if (entry.isFile() && entry.name.endsWith('.md')) {
          files.push(fullPath);
        }
      });
    } catch (error) {
      logger.warn(`Error reading directory ${currentPath}: ${error.message}`);
    }
  }

  walkDir(dir);
  return files;
}

/**
 * Get the relative path from content directory
 * @param {string} filePath - Absolute file path
 * @param {string} contentDir - Content directory path
 * @returns {string} Relative path from contentDir
 */
export function getRelativePath(filePath, contentDir) {
  return path.relative(contentDir, filePath);
}

export default {
  cleanOutput,
  ensureDir,
  writeFile,
  writeMultiple,
  copyImages,
  copyStatic,
  findMarkdownFiles,
  getRelativePath
};

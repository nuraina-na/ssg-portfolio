/**
 * Build Orchestrator - src/build.js
 * Main build process coordinating all phases
 */

import path from 'path';
import { fileURLToPath } from 'url';
import config from './config.js';
import logger from './lib/logger.js';
import * as parser from './lib/parser.js';
import * as processor from './lib/processor.js';
import * as renderer from './lib/renderer.js';
import * as fileSystem from './lib/fileSystem.js';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Main build function
 */
export async function build() {
  const startTime = Date.now();

  try {
    logger.info('Starting SSG build...');
    logger.divider();

    // Resolve absolute paths
    const contentDir = path.resolve(config.contentDir);
    const templateDir = path.resolve(config.templateDir);
    const outputDir = path.resolve(config.outputDir);
    const staticDir = path.resolve(config.staticDir);
    const imagesSourceDir = path.join(contentDir, config.images.sourceDir);
    const imagesOutputDir = path.join(outputDir, config.images.outputDir);

    // ============================================
    // Phase 1: Discovery - Find all markdown files
    // ============================================
    logger.info('📂 Phase 1: Discovering markdown files...');
    const markdownFiles = fileSystem.findMarkdownFiles(contentDir);
    const validFiles = markdownFiles.filter(f => !f.includes('/images/'));
    logger.success(`Found ${validFiles.length} markdown files`);

    if (validFiles.length === 0) {
      logger.warn('No markdown files found. Skipping build.');
      return;
    }

    // ============================================
    // Phase 2: Parsing & Processing
    // ============================================
    logger.info('📖 Phase 2: Parsing and processing content...');

    // Parse all files
    const parsed = parser.parseMultiple(validFiles);
    logger.success(`Parsed ${parsed.length} files`);

    // Get relative paths for processor
    const relativePaths = validFiles.map(f => fileSystem.getRelativePath(f, contentDir));

    // Process all content
    const processed = processor.processMultiple(parsed, relativePaths, outputDir);
    const grouped = processor.groupByType(processed);
    logger.success(`Processed ${processed.length} content items`);

    // ============================================
    // Phase 3: Setup & Cleanup
    // ============================================
    logger.info('🧹 Phase 3: Preparing output...');
    fileSystem.cleanOutput(outputDir);
    logger.success('Output directory cleaned');

    // ============================================
    // Phase 4: Template Setup
    // ============================================
    logger.info('🎨 Phase 4: Setting up templates...');
    const engine = await renderer.setupHandlebars(templateDir);
    logger.success('Templates ready');

    // ============================================
    // Phase 5: Rendering
    // ============================================
    logger.info('✨ Phase 5: Rendering pages...');
    const rendered = renderer.renderMultiple(processed, engine, config);

    // Write all rendered files
    const filesToWrite = rendered.map(({ page, html }) => ({
      path: page.outputPath,
      content: html
    }));
    fileSystem.writeMultiple(filesToWrite);

    // ============================================
    // Phase 6: Copy Assets
    // ============================================
    logger.info('📦 Phase 6: Copying assets...');
    if (config.build.copyAssets) {
      fileSystem.copyImages(imagesSourceDir, imagesOutputDir);
      fileSystem.copyStatic(staticDir, outputDir);
    }

    // ============================================
    // Build Complete
    // ============================================
    const buildTime = Date.now() - startTime;

    logger.summary({
      totalPages: processed.length,
      blogPosts: grouped.blog.length,
      projects: grouped.projects.length,
      pages: grouped.pages.length,
      images: 'copied',
      buildTime
    });

  } catch (error) {
    logger.error(`Build failed: ${error.message}`);
    if (config.build.verbose) {
      console.error(error);
    }
    process.exit(1);
  }
}

// Run build if executed directly
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  build().catch(error => {
    logger.error(error.message);
    process.exit(1);
  });
}

export default { build };

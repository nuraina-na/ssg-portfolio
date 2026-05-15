/**
 * Logger Module - src/lib/logger.js
 * Simple logging utility with different log levels
 */

const DEBUG = process.env.DEBUG === 'true' || process.env.DEBUG === '1';

const logger = {
  /**
   * Info level log
   */
  info: (message) => {
    console.log(`ℹ️  ${message}`);
  },

  /**
   * Success level log (green)
   */
  success: (message) => {
    console.log(`✅ ${message}`);
  },

  /**
   * Warning level log (yellow)
   */
  warn: (message) => {
    console.warn(`⚠️  ${message}`);
  },

  /**
   * Error level log (red)
   */
  error: (message) => {
    console.error(`❌ ${message}`);
  },

  /**
   * Debug level log (only if DEBUG enabled)
   */
  debug: (message) => {
    if (DEBUG) {
      console.log(`🐛 ${message}`);
    }
  },

  /**
   * Log a divider line
   */
  divider: () => {
    console.log('─'.repeat(50));
  },

  /**
   * Build summary with counts
   */
  summary: (stats) => {
    logger.divider();
    console.log('📊 BUILD SUMMARY');
    logger.divider();
    
    if (stats.totalPages) {
      console.log(`📄 Pages generated:     ${stats.totalPages}`);
    }
    if (stats.blogPosts) {
      console.log(`📝 Blog posts:          ${stats.blogPosts}`);
    }
    if (stats.projects) {
      console.log(`🎯 Projects:            ${stats.projects}`);
    }
    if (stats.pages) {
      console.log(`📋 Static pages:        ${stats.pages}`);
    }
    if (stats.images) {
      console.log(`🖼️  Images copied:       ${stats.images}`);
    }
    if (stats.buildTime) {
      console.log(`⏱️  Build time:          ${stats.buildTime}ms`);
    }
    
    logger.divider();
    logger.success('Build complete!');
  }
};

export default logger;

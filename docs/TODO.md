# Project TODO List
## Static Site Generator Portfolio

**Last Updated**: May 15, 2026

---

## Phase 1: Planning & Setup ✅

- [x] Define project structure
- [x] Create PRD.md (Product Requirements)
- [x] Create TECH.md (Technical Specification)
- [x] Create copilot-instructions.md
- [ ] Initialize NPM project (package.json)
- [ ] Create .gitignore
- [ ] Create README.md with setup instructions

---

## Phase 2: Core Development

### 2.1 Project Initialization
- [ ] Run `npm init`
- [ ] Install core dependencies:
  - [ ] marked
  - [ ] gray-matter
  - [ ] handlebars
  - [ ] fs-extra
  - [ ] glob
  - [ ] nodemon (devDependency)
- [ ] Create src/ folder structure
- [ ] Create config.js with defaults

### 2.2 Parser Module (src/lib/parser.js)
- [ ] Parse markdown files with frontmatter
- [ ] Extract and validate metadata
- [ ] Convert markdown to HTML
- [ ] Handle errors gracefully

### 2.3 Processor Module (src/lib/processor.js)
- [ ] Determine content type (blog/project/page)
- [ ] Calculate route/URL from file path
- [ ] Generate output file paths
- [ ] Process metadata and validate required fields
- [ ] Create content map for all pages

### 2.4 Renderer Module (src/lib/renderer.js)
- [ ] Load Handlebars layouts
- [ ] Register partials from src/templates/partials/
- [ ] Register custom helpers (date, url)
- [ ] Render HTML from templates
- [ ] Handle layout selection per content type

### 2.5 File System Module (src/lib/fileSystem.js)
- [ ] Copy images from content/images/ to dist/images/
- [ ] Copy static assets (CSS, JS) to dist/
- [ ] Create output directory structure
- [ ] Write HTML files to disk
- [ ] Cleanup/empty dist directory on build

### 2.6 Logger Module (src/lib/logger.js)
- [ ] Create simple logger with info/warn/error/success
- [ ] Add debug mode support
- [ ] Display build summary

### 2.7 Build Orchestrator (src/build.js)
- [ ] Main build function coordinating all phases
- [ ] Phase 1: Discover markdown files
- [ ] Phase 2: Parse and process content
- [ ] Phase 3: Setup Handlebars engine
- [ ] Phase 4: Render all pages
- [ ] Phase 5: Copy assets and images
- [ ] Report build results

### 2.8 Templates
- [ ] Create src/templates/layouts/default.hbs
- [ ] Create src/templates/layouts/blog.hbs
- [ ] Create src/templates/layouts/project.hbs
- [ ] Create src/templates/partials/header.hbs
- [ ] Create src/templates/partials/navigation.hbs
- [ ] Create src/templates/partials/footer.hbs
- [ ] Create src/templates/partials/card.hbs
- [ ] Create helper: src/templates/helpers/date.js
- [ ] Create helper: src/templates/helpers/url.js

### 2.9 CLI & NPM Scripts
- [ ] Create src/cli/build.js command
- [ ] Create src/cli/serve.js command
- [ ] Add npm scripts to package.json:
  - [ ] npm run build
  - [ ] npm run dev
  - [ ] npm run serve
  - [ ] npm run clean

### 2.10 Entry Point (src/index.js)
- [ ] Create main entry point
- [ ] Export build function for CLI use

---

## Phase 3: Content & Testing

### 3.1 Sample Content
- [ ] Create sample blog post: content/blog/first-post.md
- [ ] Create sample project: content/projects/sample-project.md
- [ ] Create sample page: content/pages/about.md
- [ ] Create sample images in content/images/

### 3.2 Testing
- [ ] Test build command locally
- [ ] Verify HTML output structure
- [ ] Test image copying
- [ ] Test template rendering
- [ ] Test frontmatter parsing
- [ ] Verify dev/watch mode works
- [ ] Test serve command with browser

### 3.3 Documentation
- [ ] Update README.md with usage guide
- [ ] Document frontmatter format with examples
- [ ] Document template syntax and helpers
- [ ] Create DEPLOYMENT.md for Cloudflare Pages setup

---

## Phase 4: Deployment

### 4.1 Cloudflare Pages Setup
- [ ] Create Cloudflare account (if needed)
- [ ] Connect GitHub repository
- [ ] Configure build settings:
  - [ ] Build command: npm run build
  - [ ] Output directory: dist
  - [ ] Node version: 18+
- [ ] Set domain (or use pages subdomain)
- [ ] Enable auto-deploy on git push

### 4.2 Initial Deployment
- [ ] Push code to GitHub
- [ ] Monitor build in Cloudflare dashboard
- [ ] Verify website is live
- [ ] Test website functionality
- [ ] Check performance metrics

### 4.3 Launch
- [ ] Write announcement/README
- [ ] Document deployment process
- [ ] Create backup/recovery plan
- [ ] Mark as v1.0 release

---

## Future Enhancements (v2.0+)

- [ ] Add tagging and categorization system
- [ ] Implement RSS feed generation
- [ ] Add image optimization on build
- [ ] Add syntax highlighting for code blocks
- [ ] Create theme system
- [ ] Implement incremental builds
- [ ] Add search functionality
- [ ] Minify HTML/CSS/JS output

---

## Notes

### Lightweight Principles
- Keep dependencies minimal (currently 5 core deps)
- Avoid over-engineering - simple file I/O, no databases
- Single-pass build process (no watch for v1.0, dev mode only)
- Templates are simple Handlebars, not complex
- No complex routing - file path = URL structure

### Key Files to Create
```
src/
├── index.js                    ← Entry point
├── build.js                    ← Main orchestrator
├── config.js                   ← Configuration
├── lib/
│   ├── parser.js              ← Parse markdown
│   ├── processor.js           ← Process content
│   ├── renderer.js            ← Render templates
│   ├── fileSystem.js          ← File operations
│   └── logger.js              ← Logging
├── cli/
│   ├── build.js               ← Build command
│   └── serve.js               ← Serve command
└── templates/
    ├── layouts/               ← HTML layouts
    ├── partials/              ← Reusable components
    └── helpers/               ← Template helpers
```

### Build Sequence
1. Parse markdown files → Extract frontmatter + content
2. Process metadata → Calculate URLs, validate
3. Setup templates → Load Handlebars, register partials
4. Render HTML → Process each page through template
5. Copy assets → Images and static files
6. Report done → Show summary

---

**Current Status**: Planning Complete, Ready for Phase 2 Development


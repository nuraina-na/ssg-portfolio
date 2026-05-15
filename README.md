# SSG Portfolio

A lightweight static site generator built with JavaScript and NPM for creating portfolio websites from markdown content.

## Features

- 📝 **Markdown-based Content** - Write blog posts and projects in markdown
- 🎨 **Handlebars Templates** - Simple, logic-free templating with reusable components
- 🖼️ **Image Support** - Organized image management in `/content/images/`
- ⚡ **Fast Builds** - Simple, single-pass build process
- 🚀 **Cloudflare Pages Ready** - Deploy instantly to Cloudflare Pages
- 🎯 **Lightweight** - Minimal dependencies, no databases

## Quick Start

### Prerequisites

- Node.js 16+
- NPM 7+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ssg-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the site**
   ```bash
   npm run build
   ```

4. **View the result**
   - Output is in `dist/` folder
   - Open `dist/index.html` in your browser

### Development

**Start development mode** with auto-rebuild on file changes:
```bash
npm run dev
```

**Serve with local HTTP server**:
```bash
npm run serve
```

Then open http://localhost:3000 in your browser.

### Commands

| Command | Purpose |
|---------|---------|
| `npm run build` | Build the site (generates `dist/`) |
| `npm run dev` | Start development mode with auto-rebuild |
| `npm run serve` | Build and serve locally on http://localhost:3000 |
| `npm run clean` | Remove `dist/` folder |

## Project Structure

```
ssg-portfolio/
├── content/                    # Your website content
│   ├── blog/                  # Blog posts
│   ├── projects/              # Project portfolio pages
│   ├── pages/                 # Static pages
│   └── images/                # Website images
├── src/                        # SSG source code
│   ├── index.js               # Entry point
│   ├── build.js               # Build orchestrator
│   ├── config.js              # Configuration
│   ├── lib/                   # Core modules
│   ├── cli/                   # CLI commands
│   └── templates/             # Handlebars templates
├── dist/                       # Generated website (created on build)
├── docs/                       # Development documentation
│   ├── PRD.md                 # Product Requirements
│   ├── TECH.md                # Technical Specifications
│   └── TODO.md                # Task list
├── package.json
└── README.md
```

## Creating Content

### Blog Posts

Create a markdown file in `content/blog/`:

```markdown
---
title: My First Blog Post
date: 2026-05-15
author: Your Name
description: A brief description
tags: [javascript, web]
layout: blog
---

# Your blog content here

This is markdown. Write naturally!
```

Reference images:
```markdown
![Image alt text](/images/blog/my-post/image.png)
```

### Projects

Create a markdown file in `content/projects/`:

```markdown
---
title: Project Name
description: What the project does
tags: [react, nodejs]
featured: true
link: https://github.com/user/repo
layout: project
---

Project details and description...
```

### Pages

Create a markdown file in `content/pages/`:

```markdown
---
title: About Me
layout: default
---

Your page content here...
```

## Image Management

Store all images in `content/images/` with optional nested folders:

```
content/images/
├── blog/
│   └── my-post/
│       └── header.png
├── projects/
│   └── project-name/
│       └── screenshot.png
└── pages/
    └── about/
        └── profile.jpg
```

Reference in markdown:
```markdown
![alt](/images/blog/my-post/header.png)
![alt](/images/projects/project-name/screenshot.png)
```

## Deployment to Cloudflare Pages

### Automatic Deployment (Recommended)

1. Push your code to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Connect your GitHub account
4. Select this repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version**: 18+
6. Deploy!

Your site will redeploy automatically on every git push.

### Manual Deployment

1. Run `npm run build`
2. Upload `dist/` folder to Cloudflare Pages
3. Configure custom domain (optional)

## Documentation

- [PRD.md](docs/PRD.md) - Product requirements and project overview
- [TECH.md](docs/TECH.md) - Technical architecture and implementation details
- [TODO.md](docs/TODO.md) - Development task list

## Configuration

Edit `src/config.js` to customize:
- Site title and metadata
- Input/output directories
- Markdown parsing options
- Build behavior

## Development

### Project Commands

- `npm run build` - Full build
- `npm run dev` - Development with auto-reload
- `npm run serve` - Dev server with browser
- `npm run clean` - Remove build output

### Adding Content

1. Create markdown file in appropriate folder
2. Add frontmatter metadata
3. Write content in markdown
4. Run `npm run dev` to see changes
5. Images automatically copied to `dist/images/`

## Technology Stack

- **Markdown Parser**: [marked](https://marked.js.org/)
- **Frontmatter Parser**: [gray-matter](https://github.com/jonschlinkert/gray-matter)
- **Template Engine**: [Handlebars](https://handlebarsjs.com/)
- **File System**: [fs-extra](https://github.com/jprichardson/node-fs-extra)
- **File Globbing**: [glob](https://github.com/isaacs/node-glob)
- **Dev**: [Nodemon](https://nodemon.io/) for auto-reload

## Next Steps

1. Review [docs/PRD.md](docs/PRD.md) for product overview
2. Read [docs/TECH.md](docs/TECH.md) for technical details
3. Add your first blog post to `content/blog/`
4. Run `npm run dev` to see the site
5. Deploy to Cloudflare Pages

## License

ISC

## Author

Your Name

---

**Version**: 1.0  
**Last Updated**: May 15, 2026

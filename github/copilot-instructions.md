# Project Structure and Guidelines

## Project Overview
This is a static site generator project built with JavaScript and NPM. It generates a portfolio website from markdown content and configuration files.

## Folder Organization

### `/content`
- **Purpose**: Store all website content
- **Content Types**:
  - Blog post articles
  - Portfolio project descriptions
  - Other website content
- **Format**: Markdown (.md) files
- **Examples**: demo.md and other markdown articles

### `/docs`
- **Purpose**: Store development-related documentation
- **Content Types**:
  - PRD.md (Product Requirements Document)
  - TECH.md (Technical documentation)
  - Architecture notes
  - Development guides
- **Format**: Markdown (.md) files
- **Note**: These are for internal reference and project planning, not website content

## Technology Stack
- **Language**: JavaScript
- **Package Manager**: NPM
- **Type**: Static Site Generator (SSG)

## Key Principles
- Keep website content in `/content`
- Keep development documentation in `/docs`
- Use markdown format for all documentation
- Maintain clear separation between content meant for the website and development references

---

## Task Management & Development Workflow

### Working with TODO.md

The project uses `docs/TODO.md` as the single source of truth for all development tasks organized by phase.

#### How to Approach Tasks
1. **Read the task** in TODO.md carefully
2. **Understand requirements** from PRD.md and TECH.md
3. **Complete the implementation** fully
4. **Test the work** to ensure it works
5. **Update TODO.md** - Check off the completed task
6. **Report back** with:
   - What was completed
   - Any files created/modified
   - Any blockers or decisions made
   - Ready for next task? (Wait for approval before proceeding)

#### Important Rules
- ✅ **Do ONE task at a time** - Complete it fully before moving to next
- ✅ **Always update TODO.md** when a task is done - Mark it with [x]
- ✅ **Report findings** after completing each task
- ✅ **Wait for user approval** before proceeding to the next task
- ✅ **Reference documentation** - Use PRD.md and TECH.md as guides
- ⚠️ **Do NOT start new tasks** unless user explicitly allows it

#### Workflow Example
```
1. User: "Start Phase 2.1 - Initialize NPM project"
2. Copilot: [Completes initialization, creates package.json]
3. Copilot: Updates TODO.md checkboxes for completed items
4. Copilot: Reports:
   - "✅ Completed: npm init, created package.json, installed 5 dependencies"
   - "📁 Files created: package.json, package-lock.json"
   - "Ready for Phase 2.2?"
5. User: "Yes, go ahead" OR "Wait, let me review first" OR "Do something else first"
6. Copilot: Proceeds only after explicit approval
```

#### Task Priority
Follow the order in TODO.md:
- Phase 1 → Phase 2 → Phase 3 → Phase 4
- Within each phase, complete subtasks in order
- Future enhancements are lowest priority

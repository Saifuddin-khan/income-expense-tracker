# Contributing to Income and Expense Tracker

Thank you for your interest in contributing! This guide will help you get started quickly and ensure a smooth collaboration process.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Ways to Contribute](#ways-to-contribute)
- [Development Setup](#development-setup)
- [Branch Strategy](#branch-strategy)
- [Commit Convention](#commit-convention)
- [Pull Request Process](#pull-request-process)
- [Code Style Guidelines](#code-style-guidelines)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)

---

## Code of Conduct

This project follows a standard open-source Code of Conduct. By participating, you agree to be respectful and constructive in all interactions. Harassment or exclusionary behavior of any kind will not be tolerated.

---

## Ways to Contribute

You can contribute in many ways:

- **Bug fixes** — Find and fix existing issues
- **New features** — Implement features from the [Roadmap](README.md#-roadmap)
- **Documentation** — Improve the README, add code comments, or create guides
- **Performance** — Identify and resolve bottlenecks
- **UI/UX improvements** — Enhance the design and user experience
- **Tests** — Add test coverage to components and context logic

---

## Development Setup

### 1. Fork the Repository

Click the **Fork** button on GitHub to create your own copy of the repository.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/income-expense-tracker.git
cd income-expense-tracker
```

### 3. Add Upstream Remote

```bash
git remote add upstream https://github.com/ORIGINAL_OWNER/income-expense-tracker.git
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Start the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` with Hot Module Replacement enabled.

### 6. Lint Before You Commit

```bash
npm run lint
```

---

## Branch Strategy

| Branch | Purpose |
|---|---|
| `main` | Stable, production-ready code |
| `feature/your-feature` | New features |
| `fix/issue-description` | Bug fixes |
| `docs/what-you-updated` | Documentation changes |
| `refactor/what-changed` | Code refactoring |

**Always branch off `main`:**

```bash
git checkout main
git pull upstream main
git checkout -b feature/your-feature-name
```

---

## Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/).

**Format:** `type(optional-scope): short description`

```
feat: add CSV export for transactions
fix: correct budget daily allowance calculation
docs: update installation instructions in README
style: format Transactions component with consistent spacing
refactor: extract budget date range logic into utility function
test: add unit tests for TransactionContext reducers
chore: upgrade chart.js to v4.5.1
```

**Rules:**
- Use the **imperative mood** in the description ("add", not "added" or "adds")
- Keep the description **under 72 characters**
- Reference issues in the body: `Fixes #42`

---

## Pull Request Process

1. **Ensure your branch is up to date** with upstream main:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run linting** and fix any issues:
   ```bash
   npm run lint
   ```

3. **Build the project** and confirm no errors:
   ```bash
   npm run build
   ```

4. **Push your branch** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Open a Pull Request** on GitHub:
   - Use the provided PR template
   - Fill in the **Summary**, **Changes Made**, and **Test Plan** sections
   - Link any related issues with `Closes #issue-number`
   - Assign relevant labels

6. **Respond to review feedback** promptly and push fixes to the same branch

**PR will be merged once:**
- All requested changes are addressed
- The build passes without errors
- ESLint reports no violations
- At least one maintainer has approved

---

## Code Style Guidelines

### React Components
- Use **functional components** — no class components
- One component per file, named the same as the file
- Use **named exports** for utilities, **default exports** for components

### State Management
- Use the **TransactionContext** for shared state — do not create new contexts without discussion
- Prefer `useState` for local UI state, context for cross-component data

### CSS
- Each major component has its own CSS file in `src/Layout/`
- Use **BEM-like** class naming where possible: `.budget-card__header`, `.budget-card--active`
- Avoid inline styles except for dynamic values (e.g., progress bar `width`)

### Code Quality
- No unused variables or imports (enforced by ESLint)
- Prefer `const` over `let`; avoid `var`
- Use **optional chaining** (`?.`) and **nullish coalescing** (`??`) where appropriate
- Keep functions small and focused — extract helpers when a function exceeds ~30 lines
- Do not leave `console.log` statements in production code

---

## Reporting Bugs

Use the **Bug Report** issue template. Include:

1. **What happened** — a clear description of the bug
2. **Steps to reproduce** — numbered, minimal steps
3. **Expected behavior** — what you expected to happen
4. **Actual behavior** — what actually happened
5. **Environment** — browser, OS, Node.js version
6. **Screenshots** — if the issue is visual

---

## Suggesting Features

Use the **Feature Request** issue template. Include:

1. **Problem statement** — what problem does this solve?
2. **Proposed solution** — how you envision it working
3. **Alternatives considered** — other approaches you thought about
4. **Additional context** — mockups, references, or examples

---

Thank you for helping make this project better!

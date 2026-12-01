# Localization UI Lab

A React-based development playground exploring the intersection of localization engineering, internationalization (i18n), and modern frontend development.

This project applies my professional localization engineering experience to reusable UI components, responsive multilingual layouts, translation validation, and automated testing.

## Live Demo

[View Localization UI Lab](https://localization-ui-lab.vercel.app/)

## Preview

![Localization UI Lab application screenshot](docs/images/localization-ui-lab.png)

## Features

### Internationalized UI Components

- Dynamic language switching between English and French
- Reusable language selector with active selection states
- Responsive settings components that accommodate translated text
- English and German layout comparisons demonstrating text expansion
- Language-specific HTML attributes for accessibility

### Translation Validation

JavaScript utilities for identifying common localization issues:

- Missing translation keys
- Extra translation keys
- Empty translation values

### UI and Design

- Responsive layouts using CSS Grid and Flexbox
- Reusable React components
- CSS custom properties and design tokens
- Inter variable font
- Lucide SVG icons

### Automated Testing

Unit and component tests covering:

- Default language rendering
- Language switching behavior
- Missing translation keys
- Extra translation keys
- Empty translation values

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based UI development |
| JavaScript | Application logic and translation utilities |
| CSS | Responsive layouts and component styling |
| Vite | Development environment and build tooling |
| Vitest | Automated testing |
| React Testing Library | Component behavior testing |
| ESLint | Code quality |
| Lucide React | SVG icons |
| Fontsource | Self-hosted variable fonts |
| Vercel | Application deployment |

## Getting Started

Clone the repository:

```bash
git clone https://github.com/kelliwisethebrave/localization-ui-lab.git
cd localization-ui-lab
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Testing and Code Quality

Run automated tests:

```bash
npx vitest run
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Roadmap

This project is under active development, with planned enhancements including:

- [ ] Storybook component documentation
- [ ] Interactive translation validation dashboard
- [ ] Right-to-left (RTL) layout support
- [ ] Pseudolocalization and text expansion testing
- [ ] Translation placeholder validation
- [ ] Locale-aware date and number formatting
- [ ] Multilingual typography and font fallback
- [ ] Accessibility testing
- [ ] Centralized translation management and shared locale state

## Project Motivation

With over 14 years of professional localization engineering experience, I created this project to explore how internationalization and localization best practices can be incorporated directly into frontend development.

The goal is to develop practical examples of flexible, accessible, and internationally adaptable software interfaces while strengthening my skills in React, software testing, and modern development workflows.
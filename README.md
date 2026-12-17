# Localization UI Lab

A React-based development lab exploring the intersection of localization engineering, internationalization (i18n), accessibility, and modern frontend development.

This project applies my professional localization engineering experience to reusable UI components, responsive multilingual layouts, translation validation, accessibility testing, and automated quality assurance.

## Live Demo

[View Localization UI Lab](https://localization-ui-lab.vercel.app/)

## Preview

![Localization UI Lab application screenshot](docs/images/localization-ui-lab.png)

## Features

### Internationalized UI Components

| Component | Description |
| --- | --- |
| LanguageSwitcher | Dynamic language switching between English and French |
| LanguageSelector | Accessible button-based language selection with active selection states |
| LanguageDropdown | Native language selection with semantic language metadata and independent component instances |
| SettingsCard | Responsive multilingual layouts that accommodate translated text and text expansion |

### Localization Engineering Utilities

#### JavaScript

Utilities for identifying common localization and quality assurance issues:

- Missing translation keys
- Extra translation keys
- Empty translation values
- Translation expansion detection
- Accessibility audit result filtering

#### Python

Utilities exploring localization automation and locale management:

- Translation expansion detection
- Translation expansion ratio calculation
- Unsupported locale detection
- Duplicate locale detection

### UI and Design

- Responsive layouts using CSS Grid and Flexbox
- Reusable React components
- CSS custom properties and design tokens
- CSS logical properties
- Inter variable font
- Lucide SVG icons
- Multilingual text expansion and overflow handling
- Visible keyboard focus indicators

### Storybook

Storybook provides an isolated development, documentation, and testing environment for reusable UI components.

Features include:

- Component documentation and interactive controls
- Multiple component instance testing
- Multilingual component variations
- Responsive layout testing
- Extreme text expansion scenarios
- Long unbroken text scenarios
- Automated interaction testing
- Automated accessibility audits

## Accessibility and Internationalization

The project explores accessibility considerations specific to multilingual user interfaces, including:

- Semantic HTML and native form controls
- Accessible labels and unique component IDs
- Keyboard navigation and interaction
- Visible focus indicators
- Language-specific HTML `lang` attributes
- Accessible selection states using `aria-pressed`
- Independent reusable component instances
- Multilingual text expansion and overflow handling
- WCAG AA contrast verification
- Cross-browser screen reader testing

### Accessibility Documentation

Manual accessibility reviews document testing procedures, observed behavior, troubleshooting, and known limitations.

- [LanguageDropdown Accessibility Review](docs/accessibility/language-dropdown.md)

Testing with macOS VoiceOver in Chrome and Safari revealed differences in automatic language switching and speech voice availability.

These findings demonstrate the importance of combining semantic language metadata, automated accessibility testing, and manual assistive technology testing when developing multilingual interfaces.

## Testing and Quality Assurance

The project uses multiple layers of testing to evaluate component behavior, accessibility, and multilingual UI resilience.

| Testing approach | Tools |
| --- | --- |
| Unit testing | Vitest |
| Component testing | React Testing Library |
| Interaction testing | Storybook |
| Automated accessibility testing | Storybook Accessibility Addon / axe-core |
| Manual accessibility testing | macOS VoiceOver |
| Contrast verification | WebAIM Contrast Checker |
| Responsive layout testing | Browser DevTools |
| Localization utility testing | Vitest and Python assertions |
| Code quality | ESLint |

### Test Coverage

- Default language rendering
- Language switching and selection behavior
- Accessible names and selection states
- Unique IDs and label associations
- Multiple component instance independence
- Keyboard interactions
- Language metadata
- Missing translation keys
- Extra translation keys
- Empty translation values
- Translation expansion detection
- Accessibility audit result filtering
- Unsupported locale detection
- Duplicate locale detection
- Input validation and edge cases

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based UI development |
| JavaScript | Application logic and localization utilities |
| Python | Localization automation and validation utilities |
| CSS | Responsive layouts and component styling |
| Vite | Development environment and build tooling |
| Storybook | Component development, documentation, and testing |
| Vitest | Automated testing |
| React Testing Library | Component behavior testing |
| axe-core | Automated accessibility testing |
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

Launch Storybook:

```bash
npm run storybook
```

## Testing and Code Quality

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run storybook` | Launch Storybook |
| `npx vitest run` | Run automated tests |
| `npx vitest` | Run tests in watch mode |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run build-storybook` | Build static Storybook documentation |

### Python Utilities

Python localization utilities are located in the `python/` directory.

Run the utilities and their associated assertions:

```bash
python3 python/find_expanded_translations.py
python3 python/find_unsupported_locales.py
python3 python/find_duplicate_locales.py
```

## Roadmap

This project is under active development.

### Completed

- [x] Reusable multilingual React components
- [x] JavaScript translation validation utilities
- [x] Python localization automation utilities
- [x] Unit and component regression testing
- [x] Storybook component documentation
- [x] Storybook interaction testing
- [x] Multilingual text expansion testing
- [x] Automated accessibility audits
- [x] Manual keyboard accessibility testing
- [x] Cross-browser screen reader testing
- [x] Multilingual pronunciation testing
- [x] Manual contrast verification
- [x] Accessibility review documentation

### Planned Enhancements

- [ ] Right-to-left (RTL) layout support
- [ ] Expanded CSS logical property support
- [ ] Locale direction detection
- [ ] Centralized locale configuration
- [ ] Centralized translation management and shared locale state
- [ ] TypeScript integration
- [ ] Interactive translation validation dashboard
- [ ] Pseudolocalization
- [ ] Translation placeholder validation
- [ ] Translation fallback strategies
- [ ] Locale-aware date and number formatting
- [ ] Pluralization
- [ ] Multilingual typography and font fallback
- [ ] Forced-colors compatibility testing
- [ ] Design system integration
- [ ] Continuous integration
- [ ] Performance optimization

## Project Motivation

With over 14 years of professional localization engineering experience, I created this project to explore how internationalization, localization, and accessibility best practices can be incorporated directly into frontend development.

The project bridges three interconnected disciplines:

- **Localization engineering:** Translation validation, locale management, multilingual quality assurance, and automation.
- **Frontend engineering:** Reusable React components, responsive layouts, component documentation, and modern development workflows.
- **Accessibility engineering:** Semantic HTML, keyboard interaction, assistive technology compatibility, and automated and manual accessibility testing.

The goal is to develop practical examples of flexible, accessible, and internationally adaptable software interfaces while strengthening my skills in frontend engineering, software testing, and localization automation.
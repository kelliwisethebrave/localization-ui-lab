# LanguageDropdown Accessibility Review

## Test environment

- Date: 2026-12-16
- Operating system: macOS
- Browsers: Chrome and Safari
- Screen reader: VoiceOver
- Automatic language detection: Enabled
- Languages tested: English, French, Spanish, and German

## Automated testing

| Check | Result | Notes |
|---|---|---|
| Storybook accessibility audit | Manual review required | The color-contrast rule could not determine the background color due to the SVG background image. |
| Manual contrast verification | Pass | Manual contrast calculations and visual inspection confirm that the applicable WCAG AA contrast thresholds are met in the tested environment. |

### Manual contrast verification

The dropdown uses a custom SVG background image as its
dropdown indicator. This prevents the automated accessibility
audit from reliably determining the background color.

The following color combinations were manually evaluated:

| Element | Foreground | Background | Contrast ratio | Required | Result |
|---|---|---|---|---|---|
| Dropdown text | `#1f2937` | `#ffffff` | 14.68:1 | 4.5:1 | Pass |
| Dropdown arrow | `#1f2937` | `#ffffff` | 14.68:1 | 3:1 | Pass |
| Default border | `#6b7280` | `#ffffff` | 4.83:1 | 3:1 | Pass |
| Hover border | `#374151` | `#ffffff` | 10.31:1 | 3:1 | Pass |
| Focus indicator | `#2563eb` | `#ffffff` | 5.17:1 | 3:1 | Pass |

The SVG arrow has a transparent fill and is positioned
separately from the selected language text.

The custom dropdown indicator is retained because manual
verification found no contrast violations in the tested
environment.

Right-to-left positioning and forced-colors compatibility
require further testing.

Reference: https://webaim.org/resources/contrastchecker/

## Manual testing

| Check | Result | Notes |
|---|---|---|
| Keyboard focus | Pass | The dropdown receives focus using Tab. |
| Focus visibility | Pass | A visible focus indicator is displayed. |
| Keyboard activation | Pass | The dropdown can be opened using the keyboard. |
| Keyboard navigation | Pass | Options can be navigated and selected using the keyboard. Tab and Shift+Tab allow focus to leave the control. |
| Accessible label | Pass | VoiceOver announces the associated label. |
| Control role announcement | Pass | VoiceOver identifies the control as an interactive selection control. |
| Selected value announcement | Pass | VoiceOver announces the currently selected language. |
| Available options announcement | Pass | VoiceOver announces each option during arrow-key navigation. |
| Selection change announcement | Pass | VoiceOver communicates changes to the selected language. |
| Language metadata | Pass | Each option has the appropriate `lang` attribute. |
| Language pronunciation | Browser-dependent | Pass in Safari; partial in Chrome. See multilingual pronunciation results below. |
| Multiple instances: identification | Pass | Each dropdown can be identified and navigated independently. |
| Multiple instances: label association | Pass | Each dropdown announces its associated label. |
| Multiple instances: state independence | Pass | Changing one dropdown does not affect the other. |

## Multilingual pronunciation

Each language option includes the appropriate HTML `lang`
attribute to communicate its language to assistive technologies.

### Test results

| Language | `lang` attribute | Chrome | Safari |
|---|---|---|---|
| English | `en` | Pass | Pass |
| Français | `fr` | English voice retained | Pass |
| Español | `es` | English voice retained | Pass |
| Deutsch | `de` | English voice retained | Pass after installing German voice |

### Troubleshooting and observations

- Chrome announced all language names intelligibly, but
  automatic voice switching was not observed despite
  automatic language detection being enabled.
- Safari successfully switched to French and Spanish voices
  when announcing the corresponding language options.
- Safari initially retained the English voice when announcing
  German.
- After installing a German speech voice, VoiceOver
  successfully switched to German in Safari.
- Installing the German voice resolved the pronunciation
  issue in Safari without requiring component changes.

### Overall result

- Language metadata: Pass
- Language pronunciation in Safari: Pass
- Language pronunciation in Chrome: Partial

## Findings

### Automated accessibility audit

Storybook's automated accessibility audit requires manual
contrast review because the native select element uses an
SVG background image as its dropdown indicator.

This finding does not establish a confirmed contrast violation.

### Multilingual accessibility

The existing `lang` attributes support automatic language
switching in Safari when the corresponding speech voices
are installed.

Differences between Chrome and Safari suggest that browser
and assistive technology interoperability affects
multilingual pronunciation.

## Recommended improvements

- Retain the native `select` element and its built-in
  accessibility semantics.
- Retain the appropriate `lang` attribute on each option.
- Include cross-browser screen reader testing in future
  accessibility reviews.
- Verify that appropriate speech voices are installed before
  evaluating multilingual pronunciation.
- Consider making the accessible label configurable to
  distinguish dropdowns serving different purposes.
- Evaluate right-to-left layout support.
- Evaluate forced-colors compatibility.

No component changes are currently required to address the
observed multilingual pronunciation behavior.

## Known limitations

- Automated accessibility audits cannot fully evaluate
  screen reader pronunciation or overall usability.
- Automatic language switching depends on browser support,
  assistive technology behavior, screen reader settings,
  and available speech voices.
- Correct HTML language metadata does not guarantee
  automatic voice switching in every environment.
- Chrome was not retested after installing the German voice.
- Testing was limited to macOS VoiceOver.
- Right-to-left layouts and forced-colors compatibility
  have not yet been evaluated.
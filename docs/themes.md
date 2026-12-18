---
title: Themes
---

# Themes

The look of a wizard is set on `<prolet-wizard>` with three attributes.

## Navigation

- [Home](index.md) · [Framework Concepts](framework-concepts.md) · [Getting Started](getting-started.md) · [Build a Wizard](build-a-wizard.md)
- [Registry API](registry-api.md) · [Apex Extension Points](apex-extension-points.md) · [Validation](validation.md) · [Data Model](data-model.md)
- [LWC Components](lwc-components.md) · [Themes](themes.md) · [Locked Wizards](locked-wizards.md) · [Namespace](namespace.md)
- [Deployment, Security, and Testing](deployment-security-testing.md) · [Troubleshooting](troubleshooting.md) · [Release Notes](release-notes.md) · [GitHub Pages Setup](github-pages-setup.md)

## Attributes

| Attribute         | Default                   | What it does                                                                   |
| ----------------- | ------------------------- | ------------------------------------------------------------------------------ |
| `primary-color`   | a light green (`#c8f27e`) | The main colour: buttons, the current step, focus. Any CSS colour (`#8dc8ff`). |
| `secondary-color` | a dark green (`#053027`)  | The second colour: texts and lines around the fields.                          |
| `shape`           | `round`                   | `round` or `sharp` corners of fields, buttons and tiles.                       |

```html
<prolet-wizard
  page-registry={_pageRegistry}
  primary-color="#8dc8ff"
  secondary-color="#535857"
  shape="sharp"
  wizard-type-config="Feedback"
></prolet-wizard>
```

A registry can let App Builder and Experience Builder change them: it declares them as its own `@api` properties, lists them as `<property>` in its `js-meta.xml`, for `lightning__AppPage` (type `String`) and for `lightningCommunity__Default` (type `Color`), and passes them to `<prolet-wizard>` as they are (`primary-color={primaryColor}`). On an App page a color is free text, and the wizard writes it into an inline style, so **the wizard checks it**: anything that is not a plain CSS color ("8dc8ff", "sky", a `;`, an open bracket or comment, `var(...)`, `initial`) is left out, the default color stays, and the browser console names the value once. The [feedback registry](https://github.com/itprolet/wizard-force-examples/tree/main/examples/feedback/lwc/feedbackWizardRegistry) does this. For a check of your own, the same function is `cssColor` of `prolet/wizardUtils`: `cssColor(value)` gives the color, or `null`.

## The Font

The package's font is **Acari Sans** (1.116): Light (300), Regular (400) and Italic, Medium (500), SemiBold (600), Bold (700) and Bold Italic. It comes with the package and needs nothing on your side; the browser loads only the files a page uses. Until it has loaded the text shows in the browser's sans-serif (`font-display: swap`). The variable `--wf-font-family` names it. Each of the package's components sets it on its own `:host`, so a value set around the wizard does not reach it: the wizard's font cannot be changed from outside. Your own pages can set it in their own `:host`, after the import, for their own text.

## Your Own Styles

Your pages import the package's styles and add their own:

```css
@import "prolet/styles";

.my-note {
  color: var(--wf-color-regular);
}
```

The package's variables start with `--wf-`: the colors are `--wf-color-*` (`--wf-color-primary-default`, `--wf-color-regular` …), the corners `--wf-border-*-radius`, and the shapes `--wf-shape-*`. Versions before 0.2.0 named them `--color-*`, `--border-*-radius` and `--wizard-shape-*`; a page that reads or sets them changes the names. A registry styled with Wizard Maker before this has `--wizard-shape-*` in its `WIZARD-MAKER:style` block, which the wizard no longer reads (it falls back to the round shape): run `npm run make style` again, and the block is written with the new names.

The [carRental example](https://github.com/itprolet/wizard-force-examples/tree/main/examples/carRental) goes further: a frame of its own around the wizard, tiles and photos.

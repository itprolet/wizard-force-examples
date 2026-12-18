---
title: LWC Components
---

# LWC Components

The package's components that your pages can use. Each is `prolet-...` in your templates (see [Namespace](namespace.md)); styles come with `@import "prolet/styles";`.

## Navigation

- [Home](index.md) · [Framework Concepts](framework-concepts.md) · [Getting Started](getting-started.md) · [Build a Wizard](build-a-wizard.md)
- [Registry API](registry-api.md) · [Apex Extension Points](apex-extension-points.md) · [Validation](validation.md) · [Data Model](data-model.md)
- [LWC Components](lwc-components.md) · [Themes](themes.md) · [Locked Wizards](locked-wizards.md) · [Namespace](namespace.md)
- [Deployment, Security, and Testing](deployment-security-testing.md) · [Troubleshooting](troubleshooting.md) · [Release Notes](release-notes.md) · [GitHub Pages Setup](github-pages-setup.md)

## The Wizard: `<prolet-wizard>`

| Attribute                                                                                                   | What it does                                                                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wizard-type-config`                                                                                        | The wizard type (`DeveloperName` of a `prolet__Wizard_Setup__mdt` record). Needed on App, Home and Record pages and for several wizards on one page; on an Experience page it can come from the URL (`c__wizardType`). |
| `page-registry`                                                                                             | `{ PageName: Constructor }`: the pages of this wizard.                                                                                                                                                                 |
| `validator-registry`, `page-validator-registry`                                                             | Field and page validators by name.                                                                                                                                                                                     |
| `label-registry`                                                                                            | `{ Name: text }`: the wizard's labels.                                                                                                                                                                                 |
| `primary-color`, `secondary-color`, `shape`                                                                 | The look; see [Themes](themes.md).                                                                                                                                                                                     |
| `plan-config`, `rules-config`, `initial-model`, `wizard-title-config`, `context-config`, `constants-config` | The single-page mode; see [Data Model](data-model.md).                                                                                                                                                                 |

## Inputs

The text, combobox and fixed inputs take `name`, `label`, `required`, `read-only`, `disabled`, `error`, `message` and send `change` with `{ name, value }`. The checkbox takes the same, but its answer is `checked`, and its `change` carries `{ name, checked }`. `handleChange` of `wizardPageBase` understands both. The tabset and the suggester have no `name`: see their rows.

| Component                  | Use                                                                                                      | Its own attributes                                                                                                                                                                                                                                                                                          |
| -------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prolet-input-text`        | Text, number, date, email, a multi-line text                                                             | `type`, `value`, `placeholder`, `pattern`, `restrict-to-pattern`, `min`, `max`, `max-length`, `multiline`, `strip-whitespace`, `hint`, `accept`, `readonly-textlike`, and for a phone's keyboard: `autocomplete` (`off` by default), `inputmode`, `enterkeyhint`, `autocapitalize` (as the HTML attributes) |
| `prolet-input-checkbox`    | A yes / no answer, a consent                                                                             | `checked` (not `value`: a `value` is ignored, and the box never shows its answer)                                                                                                                                                                                                                           |
| `prolet-input-combobox`    | A choice from a list                                                                                     | `items` (`[{ label, value }]`), `value`, `placeholder`, `hint`, `hint-direction` (where the hint's tooltip opens), `dropdown-direction`, `readonly-textlike`                                                                                                                                                |
| `prolet-input-fixed`       | A fixed-length code (one box per character)                                                              | `size`, `size-long`, `placeholder`, `hint`                                                                                                                                                                                                                                                                  |
| `prolet-input-suggester`   | A lookup: search as you type                                                                             | see below                                                                                                                                                                                                                                                                                                   |
| `prolet-input-button`      | A button in the package's style                                                                          | `icon`, `size`, `disabled`, `loading`, `loading-text` (what a screen reader hears while it loads), `classname`; it sends `clicked` (`onclicked`)                                                                                                                                                            |
| `prolet-input-button-icon` | An icon button                                                                                           | `icon`, `size` (pixels, or a CSS length; 24 by default), `disabled`, `classname`, `title`, `bg-color`; it sends a plain `click` (`onclick`)                                                                                                                                                                 |
| `prolet-input-tabset`      | Tabs over parts of a page: each child `<div data-role="tab" data-value="..." data-label="...">` is a tab | `value` (the open tab), `disabled`, `read-only`; no `name`: its `change` carries only `{ value }`, so handle it yourself, not with `handleChange`                                                                                                                                                           |

## Lookups: `<prolet-input-suggester>`

What a lookup may read is decided only on the server, by a `prolet__Smart_Lookup_Setting__mdt` record named in `lookup-name`. The component sends the record's name, the typed text and the arguments: never an object, fields or a query.

```html
<prolet-input-suggester
  label="Account"
  lookup-name="Expense_AccountId"
  key-field="Id"
  name-field="Name"
  selected-id={data.accountId}
  selected-name={data.accountIdName}
  onsmartlookupselected={accountSelected}
></prolet-input-suggester>
```

On a choice it sends `smartlookupselected` with `{ lookupId, selectedId, selectedName, rawData }` (not `change`: a lookup has two answers, the Id and the name). Other attributes: `display-field`, `custom-value` (accept free text), `record-id` and `arg0-value` … `arg9-value` (arguments), `placeholder`, `hint`.

The setting:

| Field                                                        | What it holds                                                                                                                                                   |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prolet__Soql__c`                                            | A query with `:query` (the typed text, as a `LIKE` pattern) and `:arg0` … `:arg9`.                                                                              |
| `prolet__ArgsBaseObjectType__c`, `prolet__ArgsFieldNames__c` | Arguments read from the record of `record-id`: its object and its fields (comma-separated, dotted paths).                                                       |
| `prolet__ApexClass__c`, `prolet__ApexMethod__c`              | Your `System.Callable` class and its method, instead of a query.                                                                                                |
| `prolet__RequiredPermission__c`                              | A custom permission the user needs: one of your org (`Name`), of another namespace (`ns__Name`), or of the package. Empty means anyone who can open the wizard. |

Every lookup runs as the user (`USER_MODE`: sharing and field access), returns at most 50 records, and gives the browser one general message on any error (the reason is in the debug log). The search rules: the text anywhere in the field, `*` is the user's wildcard (`A*` starts with A), a space matches anything between two words, `%` and `_` are plain characters. See the [serviceVisit](https://github.com/itprolet/wizard-force-examples/tree/main/examples/serviceVisit) and [clubMembership](https://github.com/itprolet/wizard-force-examples/tree/main/examples/clubMembership) examples.

## Icons

An `icon` attribute takes the name of a [Feather](https://feathericons.com) icon (4.29.2, MIT), as feathericons.com shows it: `icon="arrow-left-circle"`, `icon="edit-3"`, `icon="x"`. The icon takes the colour of the text around it, so there are no white or red variants. A name that is not one of Feather's shows nothing, with one warning in the console.

## Elements

| Component                   | Use                                    | Attributes                                                                                                                                                     |
| --------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prolet-elem-alert`         | An info, success, warning or error box | `type`, `closable`, `icon`; the text goes inside the tag                                                                                                       |
| `prolet-elem-chip`          | A coloured label                       | `color` (without one: no background), `block`                                                                                                                  |
| `prolet-elem-tile`          | A choice shown as a tile               | `icon`, `state`, `classname`                                                                                                                                   |
| `prolet-elem-marquee`       | A status line                          | `icon`, `prefix`, `status`; it can be paused and closed, and sends `close` when closed                                                                         |
| `prolet-elem-preloader`     | A spinner                              | `text`, `large`, `absolute`, `badge`                                                                                                                           |
| `prolet-elem-toasts`        | A stack of toasts                      | no attributes: `show`, `close`, `closeAll` (below)                                                                                                             |
| `prolet-elem-tooltip`       | A help button with a text              | `content` (or `text`, or the text inside the tag), `type`, `direction` (`top-right`, `top-left`, `bottom-right`, `bottom-left`; it turns when it does not fit) |
| `prolet-page-progress`      | The steps, for a frame of your own     | `pages`, `read-only`, `allow-forward`                                                                                                                          |
| `prolet-page-progress-item` | One step, for steps of your own        | `label`, `value` (its number), `active` (the current number), `disabled` (`true`: the step cannot be pressed; `false` by default)                              |

**Methods.** `show` is a method, not an attribute:

- `prolet-elem-alert`: an alert with text inside the tag and not `closable` shows itself; a `closable` one stays hidden until `alert.show()`. Without text inside the tag it does not show itself (it has no `message` attribute); after `alert.show()` it is an empty box.
- `prolet-elem-toasts`: `toasts.show(text, type, duration)` adds a toast to the stack and returns its id; `type` is `error` (the default), `warning`, `info` or `success`; `error` and `warning` stay until closed; `duration` in milliseconds (5000 by default). `toasts.close(id)` closes one, `toasts.closeAll()` all of them. The stack stays at the bottom of the visible area, above a phone's keyboard.

## A Table: `<prolet-elem-datatable>`

The table needs Lightning Web Security, with or without a `component` column, and so does the wizard: see [Troubleshooting](troubleshooting.md).

| Attribute                                                              | Default | What it does                         |
| ---------------------------------------------------------------------- | :-----: | ------------------------------------ |
| `columns`                                                              |  `[]`   | The columns (required)               |
| `data`                                                                 |  `[]`   | The rows                             |
| `fill-width`, `headless`, `footer-fade`, `fixed-columns`, `force-wrap` | `false` | Layout                               |
| `loading`                                                              | `false` | A spinner instead of the rows        |
| `empty-message`                                                        | a label | The text of an empty table           |
| `server-sort`                                                          | `false` | Sorting by the parent (`sort` event) |
| `hide-pagination`                                                      | `false` | No pages                             |
| `total`                                                                |         | Server-side paging (`page` event)    |

A column: `fieldName`, `label`, `type`, `typeData`, `align`, `sortable`, `width`, `classname`, `style`. Types: `text` (default), `number`, `boolean`, `date`, `time`, `datetime`, `richtext`, `url` (`{ icon, disabled }`), `link` (`{ url, callback, dataField, disabled, target }`), `icon` (`{ icon, title, dataField, callback, disabled }`), `chip` (`{ chipItems: [{ value, color }] }`), `component` (`{ component: "c/myCell" }`: a component of your org draws the cell).

A `component` cell gets `value`, `row` and `col` (its `typeData` holds anything else you put there); a `change` or `cellclick` it sends reaches the table as `cellchange` / `cellclick`:

```js
// c/myCell
import { LightningElement, api } from "lwc";
export default class MyCell extends LightningElement {
  @api value;
  @api row;
  @api col;
}
```

```js
columns = [
  { fieldName: "name", label: "Name" },
  { fieldName: "amount", label: "Amount", type: "component", typeData: { component: "c/myCell" } }
];
```

The cell loads `c/myCell` with a dynamic `import()`, which needs Lightning Web Security (the checkbox in Setup › Session Settings). Checked on the betas of 0.2.0, with Lightning Web Security and with Locker:

- **Lightning Experience** (an App page): the cell loads, and its `change` reaches the page as `cellchange`.
- **An LWR site**: the site publishes only the components its pages use, and one that only a cell names is not among them. The cell stays empty, and the console says `LWR3008: Error loading ... c%2FmyCell`. Put the cell component on a page of the site once, so that it is published: in its `js-meta.xml` give it the target `lightningCommunity__Page`, drop it on a page (a hidden spot or a page nobody visits is fine) and publish the site. Then the cell loads, also with `cellchange`.
- **Lightning Locker**: Lightning Experience does not compile the table at all ("LWC1503: Dynamic imports are not allowed"), with or without a `component` column, nor the wizard itself, so the package requires Lightning Web Security. An LWR site still showed the table.

Links open only for `http:`, `https:`, `mailto:`, `tel:` and paths of the site; anything else is shown as text. Events: `sort` (`{ sortBy, direction }`), `page` (`{ rowOffset, pageSize, total }`).

The [showcase example](https://github.com/itprolet/wizard-force-examples/tree/main/examples/showcase) uses the text, combobox, checkbox, button, tabset, datatable and alert.

---
title: Release Notes
---

# Release Notes

## Navigation

- [Home](index.md) · [Framework Concepts](framework-concepts.md) · [Getting Started](getting-started.md) · [Build a Wizard](build-a-wizard.md)
- [Registry API](registry-api.md) · [Apex Extension Points](apex-extension-points.md) · [Validation](validation.md) · [Data Model](data-model.md)
- [LWC Components](lwc-components.md) · [Themes](themes.md) · [Locked Wizards](locked-wizards.md) · [Namespace](namespace.md)
- [Deployment, Security, and Testing](deployment-security-testing.md) · [Troubleshooting](troubleshooting.md) · [Release Notes](release-notes.md) · [GitHub Pages Setup](github-pages-setup.md)

## 0.2.0

The first version for customer orgs. The install link and the CLI command are in [Getting Started](getting-started.md).

### Before you install

- **The betas cannot be upgraded.** An org with `0.1.0` or a `0.2.0` beta (`0.2.0.1` and later) uninstalls it first.
- **Lightning Web Security is required.** It is on by default in new orgs. With Locker no wizard loads in Lightning Experience: Locker allows neither the dynamic `import()` nor the dynamic components the wizard shows its pages with.

### What changed since the betas

If you built on a beta, these are the changes your code and records may need.

- **A wizard is `ACTIVE` or `LOCKED`.** The review state is gone. Lock and unlock a wizard with `prolet.WizardApi` (see [Locked Wizards](locked-wizards.md)).
- **Wizards are private.** `Wizard__c` has a private sharing model: a user sees their own wizards. The permission set `Wizard_Framework_Back_Office` reads all of them (see [Deployment, Security, and Testing](deployment-security-testing.md)).
- **The framework reads and writes as the user**, with the user's object and field access. Give your users the permission set `Wizard_Framework_User`; it can also be given to the users of a site. Guests of a site are refused.
- **`Wizard_Type__c` is a text field**, checked against `Wizard_Setup__mdt` when a wizard is created.
- **The constants type is `prolet__Wizard_Constant__mdt`** (it was `Wizard_Contstant__mdt`). A wizard reads only the constants its plan and rules name (see [Data Model](data-model.md)).
- **Lookups are decided by the server**, from a `Smart_Lookup_Setting__mdt` record. `c-input-suggester` has no `object-name` or `search-key`; remove them from your pages. A lookup class or a validator you name in metadata must be `global`.
- **Validators implement `IValidator` or `IPageValidator`** (see [Validation](validation.md)).
- **The CSS classes and variables start with `wf-`.** The classes were `eh-` (`wf-page`, `wf-header` …), and the theme's variables are `--wf-color-*`, `--wf-border-*-radius` and `--wf-shape-*` (see [Themes](themes.md)).
- **The icons are [Feather](https://feathericons.com)'s** (4.29.2, MIT): an `icon` attribute takes Feather's name (see [LWC Components](lwc-components.md)).
- **The font is Acari Sans 1.116**, with Light (300) and real italics.
- **A smaller global API.** [Apex Extension Points](apex-extension-points.md) lists what is `global`, and [LWC Components](lwc-components.md) the components your pages can use. The rest is internal.
- **`prolet-page-progress-item` takes `disabled`** instead of `clickable`.

### Also new

- **Phones and zoom:** the wizard, its steps and buttons, the dropdowns, tabs, the table, the modal, the toasts and the tooltips were reworked for a finger and for zoom.
- **A locked wizard is read-only** in the browser, a field without an answer too, and the keyboard does not get through the lock.
- **Two tabs on the same wizard:** a move sends the wizard's version, and a tab shown again takes the latest state.
- **`ticked`** in the rules: checkboxes that must be ticked to go on.
- **`Smart_Lookup_Setting__mdt.RequiredPermission__c`**: a lookup only for users with a custom permission.

The [examples](https://github.com/itprolet/wizard-force-examples/tree/main/examples) are written for 0.2.0.

# Changelog

## [0.3.0](https://github.com/liasoft/lit-ui/compare/v0.2.0...v0.3.0) (2026-12-11)


### Features

* @liasoft/lit-ui/core exports initTheme, base classes and types without registering elements ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))
* brand-show-label shows the brand label next to the logo in lia-app-shell and lia-navbar ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))
* cssStyle() sets inline styles through the CSSOM from the first render, for templates under a strict Content-Security-Policy ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))
* footer-label localises the footer landmark of lia-app-shell ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))
* the layout family registers lia-auth-layout, so a sign-in page does not pull the auth forms ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))
* the published stylesheet loads Bootstrap's icons from dist/icons instead of data: URIs ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))
* themeLabels localises the colour-scheme switcher of lia-app-shell, lia-navbar and lia-auth-layout ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))


### Bug Fixes

* lia-auth-layout shows the brand under the logo when both are set ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))
* templates write no style attribute, so the kit runs under a strict Content-Security-Policy ([3888529](https://github.com/liasoft/lit-ui/commit/3888529dcaa20941a1d47116d02945a3e36cd4dd))

## [0.2.0](https://github.com/liasoft/lit-ui/compare/v0.1.3...v0.2.0) (2026-10-26)


### Features

* ship the agent skills in the npm package under plugins/lit-ui/skills, matching the installed version ([1b3b6ed](https://github.com/liasoft/lit-ui/commit/1b3b6edebe146511cf6f82e19a61ac6a57b7479a))


### Bug Fixes

* **actions:** label-responsive="false" now works on lia-action-bar, and a label hidden below lg stays the accessible name ([1b3b6ed](https://github.com/liasoft/lit-ui/commit/1b3b6edebe146511cf6f82e19a61ac6a57b7479a))
* **navbar:** keep the account controls in place when search is disabled ([1b3b6ed](https://github.com/liasoft/lit-ui/commit/1b3b6edebe146511cf6f82e19a61ac6a57b7479a))
* **skills:** add a complete routed application recipe to the layout skill ([1b3b6ed](https://github.com/liasoft/lit-ui/commit/1b3b6edebe146511cf6f82e19a61ac6a57b7479a))
* **skills:** correct the confirm, data-table, settings, dashboard and editors skills against the component sources ([1b3b6ed](https://github.com/liasoft/lit-ui/commit/1b3b6edebe146511cf6f82e19a61ac6a57b7479a))


### Upgrading

* Without search, `lia-navbar` no longer renders the `.lia-collapse-search` row, and the controls block grows to fill the bar. Remove app CSS that hid that row or forced `flex-grow` on the controls block.
* Responsive action labels now carry their own accessible name, so `title: label` on responsive descriptors is no longer needed for that.
* Agents other than Claude Code can read the skills from `node_modules/@liasoft/lit-ui/plugins/lit-ui/skills/`; start with `overview/SKILL.md`.

## [0.1.3](https://github.com/liasoft/lit-ui/compare/v0.1.2...v0.1.3) (2026-08-13)


### Bug Fixes

* a dark chromatic layer to match the light theme's elegance ([#10](https://github.com/liasoft/lit-ui/issues/10)) ([05e3bde](https://github.com/liasoft/lit-ui/commit/05e3bde33345e8f015d08b2e106072e98f538044))
* retune the dark theme to VS Code's charcoal neutrals ([#8](https://github.com/liasoft/lit-ui/issues/8)) ([ff83d60](https://github.com/liasoft/lit-ui/commit/ff83d603129d9ba8c20ce1013763e66a1e8f8156))

## [0.1.2](https://github.com/liasoft/lit-ui/compare/v0.1.1...v0.1.2) (2026-08-13)


### Bug Fixes

* dark-mode palette, sidebar sub-item highlight, and Claude Code docs ([#6](https://github.com/liasoft/lit-ui/issues/6)) ([d55b25f](https://github.com/liasoft/lit-ui/commit/d55b25f6a41f31a546beb4799a017cd5239af68c))

## [0.1.1](https://github.com/liasoft/lit-ui/compare/v0.1.0...v0.1.1) (2026-08-13)


### Bug Fixes

* **deps:** bump the npm-dependencies group with 3 updates ([#4](https://github.com/liasoft/lit-ui/issues/4)) ([1d984ed](https://github.com/liasoft/lit-ui/commit/1d984ed2ee4bf739e2da18304c6d8c554c0f9357))

## 0.1.0 (2026-08-13)


### Features

* initial release of @liasoft/lit-ui ([5d47a2a](https://github.com/liasoft/lit-ui/commit/5d47a2ae93677c0f4dab3cfdd79e4f85e589970a))


### Bug Fixes

* keep the demo's side-effect imports, and give it a favicon ([a3b0e4a](https://github.com/liasoft/lit-ui/commit/a3b0e4a984208e7619d45b0acdf8ac8cb8590060))

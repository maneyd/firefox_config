# firefox_config

Minimalist **Tokyo Night** (Deep Blue + Cyan) Firefox configuration inspired by [dacctal/daccfiles](https://git.symlinx.net/daccfiles), customized with larger horizontal tabs, larger toolbar/URL bar, refresh button, and easy 5-variable color theming.

## Contents
- `chrome/userChrome.css`: Tokyo Night palette (`#1a1b26`, `#24283b`, `#c0caf5`, `#7dcfff`, `#414868`), square `0px` corners, larger tabs (`44px`), toolbar (`54px`), URL bar (`42px`), and scaled icons (`1.25x`).
- `chrome/userContent.css`: Tokyo Night theme for `about:` pages.
- `sidebery-sidebar.css`: Matching Sidebery sidebar stylesheet (`44px` tabs, `18px` font, `#7dcfff` active borders).
- `user.js`: Enables `toolkit.legacyUserProfileCustomizations.stylesheets`, normal UI density, sidebar visibility, refresh/stop button layout, and privacy defaults.
- `ffc-theme.xpi`: Original `caelus` theme extension archive from `daccfiles`.
- `restore.sh`: Restores the backed-up Firefox profile configuration.

## Setup
1. Copy `chrome/` and `user.js` into your Firefox profile directory (find it via `about:support`).
2. Restart Firefox (`Ctrl+Q` then reopen).
3. *(Optional)* To change the color scheme, edit the 5 CSS variables at the top of `chrome/userChrome.css`.
4. *(Optional)* If using Sidebery, paste `sidebery-sidebar.css` into **Sidebery Settings → Styles editor → Sidebar CSS**.

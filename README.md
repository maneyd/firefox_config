# firefox-custom

Minimalist dark (`caelus`) Firefox configuration inspired by [dacctal/daccfiles](https://git.symlinx.net/daccfiles), customized with visible horizontal tabs and larger UI sizing.

## Contents
- `chrome/userChrome.css`: `caelus` dark colorscheme (`#0f0f0f`, `#1e1f1e`, `#f4decd`, `#ef934d`), square `0px` corners, larger tabs (`40px`), toolbar (`46px`), URL bar (`36px`), and scaled icons.
- `chrome/userContent.css`: `caelus` dark theme for `about:` pages.
- `sidebery-sidebar.css`: Matching Sidebery sidebar stylesheet (`44px` tabs, `18px` font, `#ef944d` active borders).
- `user.js`: Enables `toolkit.legacyUserProfileCustomizations.stylesheets`, normal UI density, sidebar visibility, and privacy defaults.
- `ffc-theme.xpi`: Original `caelus` theme extension archive.
- `restore.sh`: Restores the backed-up Firefox profile configuration.

## Setup
1. Copy `chrome/` and `user.js` into your Firefox profile directory (find it via `about:support`).
2. Restart Firefox (`Ctrl+Q` then reopen).
3. *(Optional)* If using Sidebery, paste `sidebery-sidebar.css` into **Sidebery Settings → Styles editor → Sidebar CSS**.

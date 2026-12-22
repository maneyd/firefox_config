// Enable userChrome.css and userContent.css
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// Auto-enable Sidebery XPI placed in extensions/
user_pref("extensions.autoDisableScopes", 0);

// Show revamped sidebar cleanly (matching dacctal's #sidebar-panel-header setup)
user_pref("sidebar.revamp", true);
user_pref("sidebar.visibility", "always-show");

// Normal UI density (not compact) so bars, tabs, and icons are larger
user_pref("browser.uidensity", 0);

// Privacy & clean new tab
user_pref("extensions.pocket.enabled", false);
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("dom.security.https_only_mode", true);

// Disable telemetry / studies
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("app.shield.optoutstudies.enabled", false);

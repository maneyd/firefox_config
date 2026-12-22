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

// Toolbar layout including Refresh/Stop button next to forward arrow
user_pref("browser.uiCustomization.state", "{\"placements\":{\"widget-overflow-fixed-list\":[],\"unified-extensions-area\":[\"download-hls-m3u8_local-browser-action\",\"_03657171-72d0-4bd1-86e4-371a11cce9d3_-browser-action\",\"adguardadblocker_adguard_com-browser-action\",\"manga-translator_mangatranslator_ai-browser-action\",\"stringieee_gmail_com-browser-action\",\"vidneatdown_handancorp_com-browser-action\",\"extension_one-tab_com-browser-action\"],\"nav-bar\":[\"sidebar-button\",\"back-button\",\"forward-button\",\"stop-reload-button\",\"vertical-spacer\",\"urlbar-container\",\"customizableui-special-spring2\",\"downloads-button\",\"fxa-toolbar-menu-button\",\"unified-extensions-button\",\"_d7742d87-e61d-4b78-b8a1-b469842139fa_-browser-action\",\"webbrain_esokullu_com-browser-action\",\"_7917c4c9-c062-427a-9d29-15db676687eb_-browser-action\",\"_2d4c0962-e9ff-4cad-8039-9a8b80d9b8b6_-browser-action\",\"_3c078156-979c-498b-8990-85f7987dd929_-browser-action\"],\"toolbar-menubar\":[\"menubar-items\"],\"TabsToolbar\":[\"firefox-view-button\",\"tabbrowser-tabs\",\"new-tab-button\",\"alltabs-button\"],\"vertical-tabs\":[],\"PersonalToolbar\":[\"import-button\",\"personal-bookmarks\"]},\"seen\":[\"developer-button\",\"screenshot-button\",\"adguardadblocker_adguard_com-browser-action\",\"_d7742d87-e61d-4b78-b8a1-b469842139fa_-browser-action\",\"manga-translator_mangatranslator_ai-browser-action\",\"stringieee_gmail_com-browser-action\",\"webbrain_esokullu_com-browser-action\",\"download-hls-m3u8_local-browser-action\",\"_03657171-72d0-4bd1-86e4-371a11cce9d3_-browser-action\",\"vidneatdown_handancorp_com-browser-action\",\"_7917c4c9-c062-427a-9d29-15db676687eb_-browser-action\",\"_2d4c0962-e9ff-4cad-8039-9a8b80d9b8b6_-browser-action\",\"_3c078156-979c-498b-8990-85f7987dd929_-browser-action\",\"extension_one-tab_com-browser-action\"],\"dirtyAreaCache\":[\"nav-bar\",\"vertical-tabs\",\"PersonalToolbar\",\"toolbar-menubar\",\"TabsToolbar\",\"unified-extensions-area\"],\"currentVersion\":23,\"newElementCount\":7}");

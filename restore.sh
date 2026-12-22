#!/usr/bin/env bash
set -euo pipefail

PROFILE_DIR="$HOME/.mozilla/firefox/3njo66vv.default-release"
BACKUP_DIR="$PROFILE_DIR/backup-2026-12-22"

if [ ! -d "$BACKUP_DIR" ]; then
  echo "Backup directory not found: $BACKUP_DIR"
  exit 1
fi

echo "Restoring Firefox profile from $BACKUP_DIR..."
rm -rf "$PROFILE_DIR/chrome"
rm -f "$PROFILE_DIR/user.js"
rm -f "$PROFILE_DIR/extensions/{3c078156-979c-498b-8990-85f7987dd929}.xpi"

cp -a "$BACKUP_DIR/prefs.js" "$PROFILE_DIR/prefs.js"
if [ -f "$BACKUP_DIR/user.js" ]; then
  cp -a "$BACKUP_DIR/user.js" "$PROFILE_DIR/user.js"
fi
if [ -d "$BACKUP_DIR/chrome" ]; then
  cp -a "$BACKUP_DIR/chrome" "$PROFILE_DIR/chrome"
fi

echo "Restored! Restart Firefox for changes to take effect."

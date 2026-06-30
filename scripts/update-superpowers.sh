#!/bin/bash
set -e

SUPERPOWERS_REPO="https://github.com/obra/superpowers"
TARGET=".superpowers"
PLUGIN_JSON="$TARGET/plugin.json"
RULES_FILE="$TARGET/rules/superpowers.md"
TEMP_CLONE="/tmp/superpowers-update"

echo "==> Cloning latest superpowers..."
rm -rf "$TEMP_CLONE"
git clone --depth 1 "$SUPERPOWERS_REPO" "$TEMP_CLONE"

echo "==> Preserving custom files..."
cp "$PLUGIN_JSON" /tmp/superpowers-plugin.json.bak 2>/dev/null || true
cp "$RULES_FILE" /tmp/superpowers-rules.md.bak 2>/dev/null || true

echo "==> Replacing $TARGET..."
rm -rf "$TARGET"
mv "$TEMP_CLONE" "$TARGET"
rm -rf "$TARGET/.git"

echo "==> Restoring custom files..."
[ -f /tmp/superpowers-plugin.json.bak ] && cp /tmp/superpowers-plugin.json.bak "$PLUGIN_JSON"
[ -f /tmp/superpowers-rules.md.bak ] && mkdir -p "$TARGET/rules" && cp /tmp/superpowers-rules.md.bak "$TARGET/rules/superpowers.md"
[ ! -f "$PLUGIN_JSON" ] && echo '{"name": "superpowers"}' > "$PLUGIN_JSON"

rm -f /tmp/superpowers-plugin.json.bak /tmp/superpowers-rules.md.bak

echo "==> Done. Current version:"
head -3 "$TARGET/package.json" | grep version || echo "(unknown)"

echo ""
echo "Review with: git diff .superpowers/"
echo "Commit with: git add .superpowers/ && git commit -m \"Update superpowers\""

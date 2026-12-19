#!/bin/sh
# Renders icons and Chrome Web Store images with headless Chrome. Run from the repo root.
set -e
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROOT="$(pwd)"
shot() { # source, output, width, height
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --default-background-color=00000000 --window-size="$3,$4" \
    --screenshot="$ROOT/$2" "file://$ROOT/$1" >/dev/null 2>&1
}
shot icons/icon.svg icons/icon128.png 128 128
shot icons/icon-tight.svg icons/icon48.png 48 48
shot icons/icon-tight.svg icons/icon32.png 32 32
shot icons/icon16.svg icons/icon16.png 16 16
shot store/src/screenshot.html store/screenshot-1280x800.png 1280 800
shot store/src/promo-small.html store/promo-small-440x280.png 440 280

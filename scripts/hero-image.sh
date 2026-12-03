#!/usr/bin/env bash
# Renders the dark-mode hero to two images:
#   public/thumbnail.png  OG image, square corners (social sites crop and round it themselves)
#   <banner-path>         Profile README banner, rounded transparent corners at 2x
#                         (GitHub strips CSS from READMEs, so the rounding must be in the image)
# Needs `pnpm dev` running, agent-browser and ImageMagick.
# Usage: scripts/hero-image.sh [banner-path] [url]
set -euo pipefail

banner="${1:-banner.png}"
url="${2:-http://localhost:3000/}"
thumbnail="$(dirname "$0")/../public/thumbnail.png"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# The thumbnail is 1200x630 (the OG ratio); the banner just pads the hero evenly.
og_width=1200 og_height=630 banner_pad=40 scale=2 radius=24

agent-browser set media dark >/dev/null
agent-browser set viewport 1280 900 "$scale" >/dev/null
agent-browser open "$url" >/dev/null
# Removes the dev-mode indicator so it can't land in the capture.
read -r x y w h < <(agent-browser eval '
  document.querySelector("nextjs-portal")?.remove();
  const r = document.querySelector("#landing > div").getBoundingClientRect();
  [r.x, r.y, r.width, r.height].map(Math.round).join(" ")' | tr -d '"')
agent-browser screenshot "$tmp/page.png" >/dev/null

# Crops a WxH box centred on the hero, padded with the page's own background so the seams vanish.
crop() {
  local width=$1 height=$2 out=$3
  magick "$tmp/page.png" \
    -crop "$(( width * scale ))x$(( height * scale ))+$(( (x - (width - w) / 2) * scale ))+$(( (y - (height - h) / 2) * scale ))" +repage \
    "$out"
}

crop "$og_width" "$og_height" "$tmp/og.png"
magick "$tmp/og.png" -resize "${og_width}x${og_height}" "$thumbnail"

# The hero box already has 16px of horizontal padding (px-4), so only the rest is added there.
crop "$(( w - 32 + 2 * banner_pad ))" "$(( h + 2 * banner_pad ))" "$tmp/banner.png"
magick "$tmp/banner.png" \
  \( +clone -alpha extract -fill black -colorize 100 \
     -fill white -draw "roundrectangle 0,0 %[fx:w-1],%[fx:h-1] $(( radius * scale )),$(( radius * scale ))" \) \
  -alpha off -compose CopyOpacity -composite \
  "$banner"

echo "wrote $thumbnail and $banner"

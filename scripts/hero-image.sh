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

# Output is 1200x630 (the OG ratio) rendered at 2x; the hero is centred on the page background.
width=1200 height=630 scale=2 radius=24

agent-browser set media dark >/dev/null
agent-browser set viewport 1280 900 "$scale" >/dev/null
agent-browser open "$url" >/dev/null
# Removes the dev-mode indicator so it can't land in the capture.
read -r x y w h < <(agent-browser eval '
  document.querySelector("nextjs-portal")?.remove();
  const r = document.querySelector("#landing > div").getBoundingClientRect();
  [r.x, r.y, r.width, r.height].map(Math.round).join(" ")' | tr -d '"')
agent-browser screenshot "$tmp/page.png" >/dev/null

# Pads the hero box out to the target ratio, using the page's own background so the seams vanish.
pad_x=$(( (width - w) / 2 )) pad_y=$(( (height - h) / 2 ))
magick "$tmp/page.png" \
  -crop "$(( width * scale ))x$(( height * scale ))+$(( (x - pad_x) * scale ))+$(( (y - pad_y) * scale ))" +repage \
  "$tmp/hero.png"

magick "$tmp/hero.png" -resize "${width}x${height}" "$thumbnail"
magick "$tmp/hero.png" \
  \( +clone -alpha extract -fill black -colorize 100 \
     -fill white -draw "roundrectangle 0,0 $(( width * scale - 1 )),$(( height * scale - 1 )) $(( radius * scale )),$(( radius * scale ))" \) \
  -alpha off -compose CopyOpacity -composite \
  "$banner"

echo "wrote $thumbnail and $banner"

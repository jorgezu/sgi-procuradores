#!/bin/sh
set -eu

: "${LEGAL_NIF:?LEGAL_NIF is required for the legal pages}"

output_dir="dist"
rm -rf "$output_dir"
mkdir -p "$output_dir"

cp -R \
  aviso-legal.html \
  favicon.ico \
  googlef63ee1df7e137a7b.html \
  index.html \
  privacidad.html \
  robots.txt \
  site.webmanifest \
  sitemap.xml \
  css \
  fonts \
  img \
  js \
  "$output_dir"/

escaped_nif=$(printf '%s' "$LEGAL_NIF" | sed 's/[\/&]/\\&/g')

for page in "$output_dir/aviso-legal.html" "$output_dir/privacidad.html"; do
  sed "s/__LEGAL_NIF__/$escaped_nif/g" "$page" > "$page.tmp"
  mv "$page.tmp" "$page"
done

if grep -R -F "__LEGAL_NIF__" "$output_dir" >/dev/null; then
  echo "Build failed: unresolved legal placeholder" >&2
  exit 1
fi

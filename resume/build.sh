#!/bin/sh
# Builds public/assets/resume.pdf from resume/resume.html with headless Chrome.
cd "$(dirname "$0")/.."
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="public/assets/resume.pdf" "file://$PWD/resume/resume.html" 2>/dev/null

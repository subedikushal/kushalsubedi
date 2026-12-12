#!/usr/bin/env bash
# Compiles cv/resume.tex and copies the PDF to assets/resume.pdf, which the site serves
# at /resume.pdf (and /cv.pdf). Build side files stay in cv/build/, which git ignores.
set -euo pipefail
cd "$(dirname "$0")"
latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=build resume.tex
cp build/resume.pdf ../assets/resume.pdf
echo "Updated assets/resume.pdf"

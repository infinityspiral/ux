# DESIGN.md -- UX Portfolio

<!-- extraction-meta
source: Figma file "UX Portfolio"
scope: 9 page(s)
date: 2026-12-06
nodes-scanned: 9027
generator: figma-cli extract
-->

## 1. Identity

**In one line:** A design system using Arimo, Source Sans 3, DM Sans with 39 unique colors extracted directly from Figma.

**Signature Techniques:**
- Consistent auto-layout spacing system
- Component library with 61 variants across 11 component sets

## 2. Structure

High-level composition. Each entry: frame name, type, dimensions, auto-layout.

### Page: Foundations

_6 top-level frame(s)_

- **Foundations / Overview** · `FRAME` · 1440×264 · vertical stack, gap 40px, padding 64px · 1 children
  - **Section Header** · `FRAME` · 800×136 · vertical stack, gap 16px · 2 children
    - **Foundations** · `TEXT` · 800×48 · “Foundations”
    - **Two token tiers. Primitives hold the raw values and are hidden from Figma's pickers. Semantic tokens name a role (surface, text, card, tag…) and point at a primitive. Always bind designs to semantic tokens; several roles can share one primitive, so a color can appear once below as a primitive and several times as a role.** · `TEXT` · 800×72 · “Two token tiers. Primitives hold the raw values and are hidden from Figma's pick”
- **Foundations / Color primitives** · `FRAME` · 1440×1872 · vertical stack, gap 40px, padding 64px · 7 children
  - **Section Header** · `FRAME` · 800×88 · vertical stack, gap 16px · 2 children
    - **Color · Primitives** · `TEXT` · 800×48 · “Color · Primitives”
    - **48 raw colors, each shown once. Don't bind these directly; use a semantic token below.** · `TEXT` · 800×24 · “48 raw colors, each shown once. Don't bind these directly; use a semantic token ”
  - **Family / Neutrals** · `FRAME` · 1312×312 · vertical stack, gap 16px · 2 children
    - **Neutrals** · `TEXT` · 1312×16 · “Neutrals”
    - **Swatches** · `FRAME` · 1312×280 · horizontal row, gap 16px · 15 children
      - **Primitive / neutral/0** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/0** · `TEXT` · 120×20 · “neutral/0”
        - **#FFFFFF** · `TEXT` · 120×20 · “#FFFFFF”
      - **Primitive / neutral/20** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/20** · `TEXT` · 120×20 · “neutral/20”
        - **#FAFAFA** · `TEXT` · 120×20 · “#FAFAFA”
      - **Primitive / neutral/40** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/40** · `TEXT` · 120×20 · “neutral/40”
        - **#F5F5F5** · `TEXT` · 120×20 · “#F5F5F5”
      - **Primitive / neutral/50** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/50** · `TEXT` · 120×20 · “neutral/50”
        - **#F2F2F2** · `TEXT` · 120×20 · “#F2F2F2”
      - **Primitive / neutral/100** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/100** · `TEXT` · 120×20 · “neutral/100”
        - **#F0F0F0** · `TEXT` · 120×20 · “#F0F0F0”
      - **Primitive / neutral/200** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/200** · `TEXT` · 120×20 · “neutral/200”
        - **#DDDDDD** · `TEXT` · 120×20 · “#DDDDDD”
      - **Primitive / neutral/300** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/300** · `TEXT` · 120×20 · “neutral/300”
        - **#B0B0B0** · `TEXT` · 120×20 · “#B0B0B0”
      - **Primitive / neutral/400** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/400** · `TEXT` · 120×20 · “neutral/400”
        - **#999999** · `TEXT` · 120×20 · “#999999”
      - **Primitive / neutral/600** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/600** · `TEXT` · 120×20 · “neutral/600”
        - **#555555** · `TEXT` · 120×20 · “#555555”
      - **Primitive / neutral/800** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/800** · `TEXT` · 120×20 · “neutral/800”
        - **#333333** · `TEXT` · 120×20 · “#333333”
      - **Primitive / neutral/850** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/850** · `TEXT` · 120×20 · “neutral/850”
        - **#232323** · `TEXT` · 120×20 · “#232323”
      - **Primitive / neutral/870** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/870** · `TEXT` · 120×20 · “neutral/870”
        - **#222222** · `TEXT` · 120×20 · “#222222”
      - **Primitive / neutral/880** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/880** · `TEXT` · 120×20 · “neutral/880”
        - **#202020** · `TEXT` · 120×20 · “#202020”
      - **Primitive / neutral/950** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/950** · `TEXT` · 120×20 · “neutral/950”
        - **#0D0D0D** · `TEXT` · 120×20 · “#0D0D0D”
      - **Primitive / neutral/1000** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **neutral/1000** · `TEXT` · 120×20 · “neutral/1000”
        - **#000000** · `TEXT` · 120×20 · “#000000”
  - **Family / Greens** · `FRAME` · 1312×160 · vertical stack, gap 16px · 2 children
    - **Greens** · `TEXT` · 1312×16 · “Greens”
    - **Swatches** · `FRAME` · 1312×128 · horizontal row, gap 16px · 3 children
      - **Primitive / sage/50** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **sage/50** · `TEXT` · 120×20 · “sage/50”
        - **#F1F5E9** · `TEXT` · 120×20 · “#F1F5E9”
      - **Primitive / green/400** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **green/400** · `TEXT` · 120×20 · “green/400”
        - **#8AE05E** · `TEXT` · 120×20 · “#8AE05E”
      - **Primitive / green/900** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **green/900** · `TEXT` · 120×20 · “green/900”
        - **#21361E** · `TEXT` · 120×20 · “#21361E”
  - **Family / Teals & blues** · `FRAME` · 1312×312 · vertical stack, gap 16px · 2 children
    - **Teals & blues** · `TEXT` · 1312×16 · “Teals & blues”
    - **Swatches** · `FRAME` · 1312×280 · horizontal row, gap 16px · 12 children
      - **Primitive / teal/100** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **teal/100** · `TEXT` · 120×20 · “teal/100”
        - **#CAECE6** · `TEXT` · 120×20 · “#CAECE6”
      - **Primitive / teal/200** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **teal/200** · `TEXT` · 120×20 · “teal/200”
        - **#9DD9DE** · `TEXT` · 120×20 · “#9DD9DE”
      - **Primitive / sky/400** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **sky/400** · `TEXT` · 120×20 · “sky/400”
        - **#4FC5F4** · `TEXT` · 120×20 · “#4FC5F4”
      - **Primitive / cyan/600** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **cyan/600** · `TEXT` · 120×20 · “cyan/600”
        - **#3C9DBB** · `TEXT` · 120×20 · “#3C9DBB”
      - **Primitive / blue/300** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **blue/300** · `TEXT` · 120×20 · “blue/300”
        - **#74B4D0** · `TEXT` · 120×20 · “#74B4D0”
      - **Primitive / blue/600** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **blue/600** · `TEXT` · 120×20 · “blue/600”
        - **#0E60A3** · `TEXT` · 120×20 · “#0E60A3”
      - **Primitive / blue/800** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **blue/800** · `TEXT` · 120×20 · “blue/800”
        - **#003D75** · `TEXT` · 120×20 · “#003D75”
      - **Primitive / navy/600** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **navy/600** · `TEXT` · 120×20 · “navy/600”
        - **#335D7C** · `TEXT` · 120×20 · “#335D7C”
      - **Primitive / navy/700** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **navy/700** · `TEXT` · 120×20 · “navy/700”
        - **#2A4F90** · `TEXT` · 120×20 · “#2A4F90”
      - **Primitive / navy/900** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **navy/900** · `TEXT` · 120×20 · “navy/900”
        - **#184563** · `TEXT` · 120×20 · “#184563”
      - **Primitive / cobalt/700** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **cobalt/700** · `TEXT` · 120×20 · “cobalt/700”
        - **#1A369D** · `TEXT` · 120×20 · “#1A369D”
      - **Primitive / azure/500** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **azure/500** · `TEXT` · 120×20 · “azure/500”
        - **#4D85FF** · `TEXT` · 120×20 · “#4D85FF”
  - **Family / Warm** · `FRAME` · 1312×160 · vertical stack, gap 16px · 2 children
    - **Warm** · `TEXT` · 1312×16 · “Warm”
    - **Swatches** · `FRAME` · 1312×128 · horizontal row, gap 16px · 4 children
      - **Primitive / yellow/400** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **yellow/400** · `TEXT` · 120×20 · “yellow/400”
        - **#DBD44D** · `TEXT` · 120×20 · “#DBD44D”
      - **Primitive / amber/500** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **amber/500** · `TEXT` · 120×20 · “amber/500”
        - **#E29B32** · `TEXT` · 120×20 · “#E29B32”
      - **Primitive / orange/400** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **orange/400** · `TEXT` · 120×20 · “orange/400”
        - **#E18839** · `TEXT` · 120×20 · “#E18839”
      - **Primitive / orange/500** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **orange/500** · `TEXT` · 120×20 · “orange/500”
        - **#F2903A** · `TEXT` · 120×20 · “#F2903A”
  - **Family / Accents** · `FRAME` · 1312×160 · vertical stack, gap 16px · 2 children
    - **Accents** · `TEXT` · 1312×16 · “Accents”
    - **Swatches** · `FRAME` · 1312×128 · horizontal row, gap 16px · 2 children
      - **Primitive / magenta/500** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **magenta/500** · `TEXT` · 120×20 · “magenta/500”
        - **#D64DB6** · `TEXT` · 120×20 · “#D64DB6”
      - **Primitive / violet/400** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **violet/400** · `TEXT` · 120×20 · “violet/400”
        - **#BD80FF** · `TEXT` · 120×20 · “#BD80FF”
  - **Family / Alpha (transparent)** · `FRAME` · 1312×312 · vertical stack, gap 16px · 2 children
    - **Alpha (transparent)** · `TEXT` · 1312×16 · “Alpha (transparent)”
    - **Swatches** · `FRAME` · 1312×280 · horizontal row, gap 16px · 11 children
      - **Primitive / alpha/white-6** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/white-6** · `TEXT` · 120×20 · “alpha/white-6”
        - **#FFFFFF 6%** · `TEXT` · 120×20 · “#FFFFFF 6%”
      - **Primitive / alpha/white-62** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/white-62** · `TEXT` · 120×20 · “alpha/white-62”
        - **#FFFFFF 62%** · `TEXT` · 120×20 · “#FFFFFF 62%”
      - **Primitive / alpha/white-65** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/white-65** · `TEXT` · 120×20 · “alpha/white-65”
        - **#FFFFFF 65%** · `TEXT` · 120×20 · “#FFFFFF 65%”
      - **Primitive / alpha/grey-34** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/grey-34** · `TEXT` · 120×20 · “alpha/grey-34”
        - **#595959 34%** · `TEXT` · 120×20 · “#595959 34%”
      - **Primitive / alpha/grey-91** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/grey-91** · `TEXT` · 120×20 · “alpha/grey-91”
        - **#595959 91%** · `TEXT` · 120×20 · “#595959 91%”
      - **Primitive / alpha/black-6** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/black-6** · `TEXT` · 120×20 · “alpha/black-6”
        - **#000000 6%** · `TEXT` · 120×20 · “#000000 6%”
      - **Primitive / alpha/black-9** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/black-9** · `TEXT` · 120×20 · “alpha/black-9”
        - **#000000 9%** · `TEXT` · 120×20 · “#000000 9%”
      - **Primitive / alpha/black-20** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/black-20** · `TEXT` · 120×20 · “alpha/black-20”
        - **#000000 20%** · `TEXT` · 120×20 · “#000000 20%”
      - **Primitive / alpha/black-30** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/black-30** · `TEXT` · 120×20 · “alpha/black-30”
        - **#000000 30%** · `TEXT` · 120×20 · “#000000 30%”
      - **Primitive / alpha/black-62** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/black-62** · `TEXT` · 120×20 · “alpha/black-62”
        - **#000000 62%** · `TEXT` · 120×20 · “#000000 62%”
      - **Primitive / alpha/black-65** · `FRAME` · 120×128 · vertical stack, gap 8px · 3 children
        - **Chip** · `FRAME` · 120×72 · vertical stack
        - **alpha/black-65** · `TEXT` · 120×20 · “alpha/black-65”
        - **#000000 65%** · `TEXT` · 120×20 · “#000000 65%”
- **Foundations / Color tokens** · `FRAME` · 1440×2368 · vertical stack, gap 40px, padding 64px · 2 children
  - **Section Header** · `FRAME` · 800×112 · vertical stack, gap 16px · 2 children
    - **Color · Semantic tokens** · `TEXT` · 800×48 · “Color · Semantic tokens”
    - **Bind to these. The arrow shows which primitive each role uses, so shared colors (white is used by six roles) are intentional.** · `TEXT` · 800×48 · “Bind to these. The arrow shows which primitive each role uses, so shared colors ”
  - **Role Grid** · `FRAME` · 1312×2088 · horizontal row, gap 24px · 8 children
    - **Role / Surface** · `FRAME` · 421×904 · vertical stack, gap 16px, padding 24px · 16 children
      - **Surface** · `TEXT` · 373×16 · “Surface”
      - **Token / color/surface/page** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/page** · `TEXT` · 317×20 · “surface/page”
          - **→ sage/50** · `TEXT` · 317×20 · “→ sage/50”
      - **Token / color/surface/band-1** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/band-1** · `TEXT` · 317×20 · “surface/band-1”
          - **→ sage/50** · `TEXT` · 317×20 · “→ sage/50”
      - **Token / color/surface/band-2** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/band-2** · `TEXT` · 317×20 · “surface/band-2”
          - **→ teal/100** · `TEXT` · 317×20 · “→ teal/100”
      - **Token / color/surface/band-3** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/band-3** · `TEXT` · 317×20 · “surface/band-3”
          - **→ teal/200** · `TEXT` · 317×20 · “→ teal/200”
      - **Token / color/surface/band-4** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/band-4** · `TEXT` · 317×20 · “surface/band-4”
          - **→ blue/300** · `TEXT` · 317×20 · “→ blue/300”
      - **Token / color/surface/raised** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/raised** · `TEXT` · 317×20 · “surface/raised”
          - **→ neutral/0** · `TEXT` · 317×20 · “→ neutral/0”
      - **Token / color/surface/inverse-1** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/inverse-1** · `TEXT` · 317×20 · “surface/inverse-1”
          - **→ blue/600** · `TEXT` · 317×20 · “→ blue/600”
      - **Token / color/surface/inverse-2** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/inverse-2** · `TEXT` · 317×20 · “surface/inverse-2”
          - **→ blue/800** · `TEXT` · 317×20 · “→ blue/800”
      - **Token / color/surface/inverse-3** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/inverse-3** · `TEXT` · 317×20 · “surface/inverse-3”
          - **→ neutral/870** · `TEXT` · 317×20 · “→ neutral/870”
      - **Token / color/surface/card-hover** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/card-hover** · `TEXT` · 317×20 · “surface/card-hover”
          - **→ neutral/50** · `TEXT` · 317×20 · “→ neutral/50”
      - **Token / color/surface/nav** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/nav** · `TEXT` · 317×20 · “surface/nav”
          - **→ neutral/0** · `TEXT` · 317×20 · “→ neutral/0”
      - **Token / color/surface/preview** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/preview** · `TEXT` · 317×20 · “surface/preview”
          - **→ neutral/0** · `TEXT` · 317×20 · “→ neutral/0”
      - **Token / color/surface/nav-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/nav-mobile** · `TEXT` · 317×20 · “surface/nav-mobile”
          - **→ neutral/950** · `TEXT` · 317×20 · “→ neutral/950”
      - **Token / color/surface/subtle** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/subtle** · `TEXT` · 317×20 · “surface/subtle”
          - **→ neutral/20** · `TEXT` · 317×20 · “→ neutral/20”
      - **Token / color/surface/table-header** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **surface/table-header** · `TEXT` · 317×20 · “surface/table-header”
          - **→ neutral/40** · `TEXT` · 317×20 · “→ neutral/40”
    - **Role / Text** · `FRAME` · 421×680 · vertical stack, gap 16px, padding 24px · 12 children
      - **Text** · `TEXT` · 373×16 · “Text”
      - **Token / color/text/default** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/default** · `TEXT` · 317×20 · “text/default”
          - **→ neutral/1000** · `TEXT` · 317×20 · “→ neutral/1000”
      - **Token / color/text/on-inverse** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/on-inverse** · `TEXT` · 317×20 · “text/on-inverse”
          - **→ neutral/0** · `TEXT` · 317×20 · “→ neutral/0”
      - **Token / color/text/on-inverse-muted** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/on-inverse-muted** · `TEXT` · 317×20 · “text/on-inverse-muted”
          - **→ alpha/white-62** · `TEXT` · 317×20 · “→ alpha/white-62”
      - **Token / color/text/on-inverse-3** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/on-inverse-3** · `TEXT` · 317×20 · “text/on-inverse-3”
          - **→ neutral/300** · `TEXT` · 317×20 · “→ neutral/300”
      - **Token / color/text/hover** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/hover** · `TEXT` · 317×20 · “text/hover”
          - **→ neutral/800** · `TEXT` · 317×20 · “→ neutral/800”
      - **Token / color/text/caption** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/caption** · `TEXT` · 317×20 · “text/caption”
          - **→ alpha/black-62** · `TEXT` · 317×20 · “→ alpha/black-62”
      - **Token / color/text/button** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/button** · `TEXT` · 317×20 · “text/button”
          - **→ alpha/grey-91** · `TEXT` · 317×20 · “→ alpha/grey-91”
      - **Token / color/text/nav-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/nav-mobile** · `TEXT` · 317×20 · “text/nav-mobile”
          - **→ neutral/100** · `TEXT` · 317×20 · “→ neutral/100”
      - **Token / color/text/table-label** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/table-label** · `TEXT` · 317×20 · “text/table-label”
          - **→ neutral/400** · `TEXT` · 317×20 · “→ neutral/400”
      - **Token / color/text/highlight** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/highlight** · `TEXT` · 317×20 · “text/highlight”
          - **→ blue/600** · `TEXT` · 317×20 · “→ blue/600”
      - **Token / color/text/nav-muted** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **text/nav-muted** · `TEXT` · 317×20 · “text/nav-muted”
          - **→ neutral/600** · `TEXT` · 317×20 · “→ neutral/600”
    - **Role / Heading** · `FRAME` · 421×288 · vertical stack, gap 16px, padding 24px · 5 children
      - **Heading** · `TEXT` · 373×16 · “Heading”
      - **Token / color/heading/on-inverse-2** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **heading/on-inverse-2** · `TEXT` · 317×20 · “heading/on-inverse-2”
          - **→ blue/300** · `TEXT` · 317×20 · “→ blue/300”
      - **Token / color/heading/on-inverse-3** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **heading/on-inverse-3** · `TEXT` · 317×20 · “heading/on-inverse-3”
          - **→ orange/400** · `TEXT` · 317×20 · “→ orange/400”
      - **Token / color/heading/h3-on-inverse-3** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **heading/h3-on-inverse-3** · `TEXT` · 317×20 · “heading/h3-on-inverse-3”
          - **→ cyan/600** · `TEXT` · 317×20 · “→ cyan/600”
      - **Token / color/heading/section** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **heading/section** · `TEXT` · 317×20 · “heading/section”
          - **→ navy/900** · `TEXT` · 317×20 · “→ navy/900”
    - **Role / Project card** · `FRAME` · 421×792 · vertical stack, gap 16px, padding 24px · 14 children
      - **Project card** · `TEXT` · 373×16 · “Project card”
      - **Token / color/card/proofing/bg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/proofing/bg** · `TEXT` · 317×20 · “card/proofing/bg”
          - **→ neutral/850** · `TEXT` · 317×20 · “→ neutral/850”
      - **Token / color/card/aprimo/bg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/aprimo/bg** · `TEXT` · 317×20 · “card/aprimo/bg”
          - **→ navy/600** · `TEXT` · 317×20 · “→ navy/600”
      - **Token / color/card/aquent/bg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/aquent/bg** · `TEXT` · 317×20 · “card/aquent/bg”
          - **→ amber/500** · `TEXT` · 317×20 · “→ amber/500”
      - **Token / color/card/boeing/bg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/boeing/bg** · `TEXT` · 317×20 · “card/boeing/bg”
          - **→ cobalt/700** · `TEXT` · 317×20 · “→ cobalt/700”
      - **Token / color/card/john-deere/bg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/john-deere/bg** · `TEXT` · 317×20 · “card/john-deere/bg”
          - **→ green/900** · `TEXT` · 317×20 · “→ green/900”
      - **Token / color/card/dell/bg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/dell/bg** · `TEXT` · 317×20 · “card/dell/bg”
          - **→ neutral/880** · `TEXT` · 317×20 · “→ neutral/880”
      - **Token / color/card/pixelmania/bg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/pixelmania/bg** · `TEXT` · 317×20 · “card/pixelmania/bg”
          - **→ navy/700** · `TEXT` · 317×20 · “→ navy/700”
      - **Token / color/card/on-dark/title** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/on-dark/title** · `TEXT` · 317×20 · “card/on-dark/title”
          - **→ neutral/0** · `TEXT` · 317×20 · “→ neutral/0”
      - **Token / color/card/on-dark/body** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/on-dark/body** · `TEXT` · 317×20 · “card/on-dark/body”
          - **→ alpha/white-62** · `TEXT` · 317×20 · “→ alpha/white-62”
      - **Token / color/card/on-light/title** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/on-light/title** · `TEXT` · 317×20 · “card/on-light/title”
          - **→ neutral/1000** · `TEXT` · 317×20 · “→ neutral/1000”
      - **Token / color/card/on-light/body** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/on-light/body** · `TEXT` · 317×20 · “card/on-light/body”
          - **→ neutral/1000** · `TEXT` · 317×20 · “→ neutral/1000”
      - **Token / color/card/hover/title** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/hover/title** · `TEXT` · 317×20 · “card/hover/title”
          - **→ neutral/800** · `TEXT` · 317×20 · “→ neutral/800”
      - **Token / color/card/hover/body** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **card/hover/body** · `TEXT` · 317×20 · “card/hover/body”
          - **→ neutral/800** · `TEXT` · 317×20 · “→ neutral/800”
    - **Role / Tag** · `FRAME` · 421×680 · vertical stack, gap 16px, padding 24px · 12 children
      - **Tag** · `TEXT` · 373×16 · “Tag”
      - **Token / color/tag/ux** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/ux** · `TEXT` · 317×20 · “tag/ux”
          - **→ orange/500** · `TEXT` · 317×20 · “→ orange/500”
      - **Token / color/tag/ui** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/ui** · `TEXT` · 317×20 · “tag/ui”
          - **→ yellow/400** · `TEXT` · 317×20 · “→ yellow/400”
      - **Token / color/tag/uxr** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/uxr** · `TEXT` · 317×20 · “tag/uxr”
          - **→ green/400** · `TEXT` · 317×20 · “→ green/400”
      - **Token / color/tag/vis** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/vis** · `TEXT` · 317×20 · “tag/vis”
          - **→ sky/400** · `TEXT` · 317×20 · “→ sky/400”
      - **Token / color/tag/ai** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/ai** · `TEXT` · 317×20 · “tag/ai”
          - **→ magenta/500** · `TEXT` · 317×20 · “→ magenta/500”
      - **Token / color/tag/dev** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/dev** · `TEXT` · 317×20 · “tag/dev”
          - **→ violet/400** · `TEXT` · 317×20 · “→ violet/400”
      - **Token / color/tag/redacted** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/redacted** · `TEXT` · 317×20 · “tag/redacted”
          - **→ neutral/1000** · `TEXT` · 317×20 · “→ neutral/1000”
      - **Token / color/tag/text** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/text** · `TEXT` · 317×20 · “tag/text”
          - **→ alpha/black-65** · `TEXT` · 317×20 · “→ alpha/black-65”
      - **Token / color/tag/border** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/border** · `TEXT` · 317×20 · “tag/border”
          - **→ alpha/black-30** · `TEXT` · 317×20 · “→ alpha/black-30”
      - **Token / color/tag/redacted-text** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/redacted-text** · `TEXT` · 317×20 · “tag/redacted-text”
          - **→ alpha/white-65** · `TEXT` · 317×20 · “→ alpha/white-65”
      - **Token / color/tag/redacted-border** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **tag/redacted-border** · `TEXT` · 317×20 · “tag/redacted-border”
          - **→ alpha/white-65** · `TEXT` · 317×20 · “→ alpha/white-65”
    - **Role / Border** · `FRAME` · 421×400 · vertical stack, gap 16px, padding 24px · 7 children
      - **Border** · `TEXT` · 373×16 · “Border”
      - **Token / color/border/card-rim** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **border/card-rim** · `TEXT` · 317×20 · “border/card-rim”
          - **→ alpha/white-6** · `TEXT` · 317×20 · “→ alpha/white-6”
      - **Token / color/border/nav** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **border/nav** · `TEXT` · 317×20 · “border/nav”
          - **→ alpha/black-9** · `TEXT` · 317×20 · “→ alpha/black-9”
      - **Token / color/border/button** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **border/button** · `TEXT` · 317×20 · “border/button”
          - **→ alpha/grey-34** · `TEXT` · 317×20 · “→ alpha/grey-34”
      - **Token / color/border/button-hover** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **border/button-hover** · `TEXT` · 317×20 · “border/button-hover”
          - **→ alpha/grey-91** · `TEXT` · 317×20 · “→ alpha/grey-91”
      - **Token / color/border/card-rim-hover** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **border/card-rim-hover** · `TEXT` · 317×20 · “border/card-rim-hover”
          - **→ alpha/black-6** · `TEXT` · 317×20 · “→ alpha/black-6”
      - **Token / color/border/hairline** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **border/hairline** · `TEXT` · 317×20 · “border/hairline”
          - **→ neutral/200** · `TEXT` · 317×20 · “→ neutral/200”
    - **Role / Icon & accent** · `FRAME` · 421×344 · vertical stack, gap 16px, padding 24px · 6 children
      - **Icon & accent** · `TEXT` · 373×16 · “Icon & accent”
      - **Token / color/accent/nav** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **accent/nav** · `TEXT` · 317×20 · “accent/nav”
          - **→ azure/500** · `TEXT` · 317×20 · “→ azure/500”
      - **Token / color/icon/default** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **icon/default** · `TEXT` · 317×20 · “icon/default”
          - **→ neutral/1000** · `TEXT` · 317×20 · “→ neutral/1000”
      - **Token / color/icon/feature** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **icon/feature** · `TEXT` · 317×20 · “icon/feature”
          - **→ blue/300** · `TEXT` · 317×20 · “→ blue/300”
      - **Token / color/icon/knockout** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **icon/knockout** · `TEXT` · 317×20 · “icon/knockout”
          - **→ neutral/0** · `TEXT` · 317×20 · “→ neutral/0”
      - **Token / color/icon/button** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **icon/button** · `TEXT` · 317×20 · “icon/button”
          - **→ alpha/grey-91** · `TEXT` · 317×20 · “→ alpha/grey-91”
    - **Role / Effect** · `FRAME` · 421×120 · vertical stack, gap 16px, padding 24px · 2 children
      - **Effect** · `TEXT` · 373×16 · “Effect”
      - **Token / color/effect/shadow** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Chip** · `FRAME` · 40×40 · vertical stack
        - **Names** · `FRAME` · 317×40 · vertical stack · 2 children
          - **effect/shadow** · `TEXT` · 317×20 · “effect/shadow”
          - **→ alpha/black-20** · `TEXT` · 317×20 · “→ alpha/black-20”
- **Foundations / Shape & elevation** · `FRAME` · 1440×1524 · vertical stack, gap 40px, padding 64px · 4 children
  - **Section Header** · `FRAME` · 800×112 · vertical stack, gap 16px · 2 children
    - **Radius, borders & elevation** · `TEXT` · 800×48 · “Radius, borders & elevation”
    - **T-shirt scales for corner radius and stroke width, and Material-style elevation levels (y offset = dp, blur = 2 × dp). Every box is bound to the token or style it shows.** · `TEXT` · 800×48 · “T-shirt scales for corner radius and stroke width, and Material-style elevation ”
  - **Group / Radius** · `FRAME` · 1312×322 · vertical stack, gap 24px, padding 40px · 2 children
    - **Group Header** · `FRAME` · 1232×48 · vertical stack, gap 8px · 2 children
      - **Radius** · `TEXT` · 1232×16 · “Radius”
      - **5 sizes. Similar values were merged: 3→4 (xs), 14→16 (md), 20→24 (lg).** · `TEXT` · 1232×24 · “5 sizes. Similar values were merged: 3→4 (xs), 14→16 (md), 20→24 (lg).”
    - **Items** · `FRAME` · 1232×170 · horizontal row, gap 40px · 5 children
      - **Radius / radius/xs** · `FRAME` · 140×150 · vertical stack, gap 12px · 2 children
        - **Box** · `FRAME` · 96×96 · vertical stack
        - **Meta** · `FRAME` · 140×42 · vertical stack, gap 2px · 2 children
          - **XS** · `TEXT` · 140×20 · “XS”
          - **4px · Tags, logo tiles** · `TEXT` · 140×20 · “4px · Tags, logo tiles”
      - **Radius / radius/sm** · `FRAME` · 140×170 · vertical stack, gap 12px · 2 children
        - **Box** · `FRAME` · 96×96 · vertical stack
        - **Meta** · `FRAME` · 140×62 · vertical stack, gap 2px · 2 children
          - **SM** · `TEXT` · 140×20 · “SM”
          - **8px · Buttons, previews, chips** · `TEXT` · 140×40 · “8px · Buttons, previews, chips”
      - **Radius / radius/md** · `FRAME` · 140×150 · vertical stack, gap 12px · 2 children
        - **Box** · `FRAME` · 96×96 · vertical stack
        - **Meta** · `FRAME` · 140×42 · vertical stack, gap 2px · 2 children
          - **MD** · `TEXT` · 140×20 · “MD”
          - **16px · Section nav pill** · `TEXT` · 140×20 · “16px · Section nav pill”
      - **Radius / radius/lg** · `FRAME` · 140×150 · vertical stack, gap 12px · 2 children
        - **Box** · `FRAME` · 96×96 · vertical stack
        - **Meta** · `FRAME` · 140×42 · vertical stack, gap 2px · 2 children
          - **LG** · `TEXT` · 140×20 · “LG”
          - **24px · Cards, bubbles** · `TEXT` · 140×20 · “24px · Cards, bubbles”
      - **Radius / radius/full** · `FRAME` · 140×150 · vertical stack, gap 12px · 2 children
        - **Box** · `FRAME` · 96×96 · vertical stack
        - **Meta** · `FRAME` · 140×42 · vertical stack, gap 2px · 2 children
          - **FULL** · `TEXT` · 140×20 · “FULL”
          - **full · Bars, dots, avatars** · `TEXT` · 140×20 · “full · Bars, dots, avatars”
  - **Group / Border width** · `FRAME` · 1312×302 · vertical stack, gap 24px, padding 40px · 2 children
    - **Group Header** · `FRAME` · 1232×48 · vertical stack, gap 8px · 2 children
      - **Border width** · `TEXT` · 1232×16 · “Border width”
      - **3 sizes.** · `TEXT` · 1232×24 · “3 sizes.”
    - **Items** · `FRAME` · 1232×150 · horizontal row, gap 40px · 3 children
      - **Border / border-width/sm** · `FRAME` · 140×150 · vertical stack, gap 12px · 2 children
        - **Box** · `FRAME` · 96×96 · vertical stack
        - **Meta** · `FRAME` · 140×42 · vertical stack, gap 2px · 2 children
          - **SM** · `TEXT` · 140×20 · “SM”
          - **1px · Hairlines, tags** · `TEXT` · 140×20 · “1px · Hairlines, tags”
      - **Border / border-width/md** · `FRAME` · 140×150 · vertical stack, gap 12px · 2 children
        - **Box** · `FRAME` · 96×96 · vertical stack
        - **Meta** · `FRAME` · 140×42 · vertical stack, gap 2px · 2 children
          - **MD** · `TEXT` · 140×20 · “MD”
          - **2px · Buttons** · `TEXT` · 140×20 · “2px · Buttons”
      - **Border / border-width/lg** · `FRAME` · 140×150 · vertical stack, gap 12px · 2 children
        - **Box** · `FRAME` · 96×96 · vertical stack
        - **Meta** · `FRAME` · 140×42 · vertical stack, gap 2px · 2 children
          - **LG** · `TEXT` · 140×20 · “LG”
          - **8px · Project card rim** · `TEXT` · 140×20 · “8px · Project card rim”
  - **Group / Elevation** · `FRAME` · 1312×540 · vertical stack, gap 24px, padding 40px · 2 children
    - **Group Header** · `FRAME` · 1232×48 · vertical stack, gap 8px · 2 children
      - **Elevation** · `TEXT` · 1232×16 · “Elevation”
      - **Levels 1–5 share one shadow color (color/effect/shadow). Primitives elevation/1–5 hold the dp values.** · `TEXT` · 1232×24 · “Levels 1–5 share one shadow color (color/effect/shadow). Primitives elevation/1–”
    - **Items** · `FRAME` · 1232×388 · horizontal row, gap 40px · 6 children
      - **Elevation Item 1** · `FRAME` · 200×178 · vertical stack, gap 16px · 2 children
        - **Elevation / Elevation/Level 1** · `FRAME` · 200×120 · vertical stack
        - **Meta** · `FRAME` · 200×42 · vertical stack, gap 2px · 2 children
          - **Level 1** · `TEXT` · 200×20 · “Level 1”
          - **1dp · y 1 · blur 2** · `TEXT` · 200×20 · “1dp · y 1 · blur 2”
      - **Elevation Item 2** · `FRAME` · 200×178 · vertical stack, gap 16px · 2 children
        - **Elevation / Elevation/Level 2** · `FRAME` · 200×120 · vertical stack
        - **Meta** · `FRAME` · 200×42 · vertical stack, gap 2px · 2 children
          - **Level 2** · `TEXT` · 200×20 · “Level 2”
          - **3dp · y 3 · blur 6** · `TEXT` · 200×20 · “3dp · y 3 · blur 6”
      - **Elevation Item 3** · `FRAME` · 200×178 · vertical stack, gap 16px · 2 children
        - **Elevation / Elevation/Level 3** · `FRAME` · 200×120 · vertical stack
        - **Meta** · `FRAME` · 200×42 · vertical stack, gap 2px · 2 children
          - **Level 3** · `TEXT` · 200×20 · “Level 3”
          - **6dp · y 6 · blur 12** · `TEXT` · 200×20 · “6dp · y 6 · blur 12”
      - **Elevation Item 4** · `FRAME` · 200×178 · vertical stack, gap 16px · 2 children
        - **Elevation / Elevation/Level 4** · `FRAME` · 200×120 · vertical stack
        - **Meta** · `FRAME` · 200×42 · vertical stack, gap 2px · 2 children
          - **Level 4** · `TEXT` · 200×20 · “Level 4”
          - **8dp · y 8 · blur 16** · `TEXT` · 200×20 · “8dp · y 8 · blur 16”
      - **Elevation Item 5** · `FRAME` · 200×178 · vertical stack, gap 16px · 2 children
        - **Elevation / Elevation/Level 5** · `FRAME` · 200×120 · vertical stack
        - **Meta** · `FRAME` · 200×42 · vertical stack, gap 2px · 2 children
          - **Level 5** · `TEXT` · 200×20 · “Level 5”
          - **12dp · y 12 · blur 24** · `TEXT` · 200×20 · “12dp · y 12 · blur 24”
      - **Elevation Item Inset** · `FRAME` · 200×178 · vertical stack, gap 16px · 2 children
        - **Elevation / Elevation/Inset** · `FRAME` · 200×120 · vertical stack
        - **Meta** · `FRAME` · 200×42 · vertical stack, gap 2px · 2 children
          - **Inset** · `TEXT` · 200×20 · “Inset”
          - **inner · blur 24 · recessed previews** · `TEXT` · 200×20 · “inner · blur 24 · recessed previews”
- **Foundations / Typography** · `FRAME` · 1440×2720 · vertical stack, gap 40px, padding 64px · 3 children
  - **Section Header** · `FRAME` · 800×136 · vertical stack, gap 16px · 2 children
    - **Typography** · `TEXT` · 800×48 · “Typography”
    - **Two groups. The type scale is the general ladder any page can use (tokens typography/scale/*). Component styles belong to one component (tokens typography/component/*) and may reuse scale tokens. Families live in typography/family/*.** · `TEXT` · 800×72 · “Two groups. The type scale is the general ladder any page can use (tokens typogr”
  - **Group / Type scale** · `FRAME` · 1312×1048 · vertical stack, gap 32px, padding 40px · 4 children
    - **Group Header** · `FRAME` · 1232×80 · vertical stack, gap 8px · 2 children
      - **Type scale** · `TEXT` · 1232×48 · “Type scale”
      - **9 styles: headings on a 1.2 ratio, three body styles and an overline.** · `TEXT` · 1232×24 · “9 styles: headings on a 1.2 ratio, three body styles and an overline.”
    - **Subgroup / Heading** · `FRAME` · 1232×440 · vertical stack, gap 16px · 6 children
      - **Heading** · `TEXT` · 1232×16 · “Heading”
      - **Type / Scale/Heading/H1** · `FRAME` · 1232×83 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Heading/H1** · `TEXT` · 360×20 · “Heading/H1”
          - **Arimo Bold · 68.8/83 · -1.38 tracking** · `TEXT` · 360×20 · “Arimo Bold · 68.8/83 · -1.38 tracking”
          - **tokens: scale/h1** · `TEXT` · 360×20 · “tokens: scale/h1”
        - **Sample** · `FRAME` · 848×83 · vertical stack · 1 children
          - **Hello!** · `TEXT` · 848×83 · “Hello!”
      - **Type / Scale/Heading/H2** · `FRAME` · 1232×69 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Heading/H2** · `TEXT` · 360×20 · “Heading/H2”
          - **Arimo Bold · 57.3/69 · -1.15 tracking** · `TEXT` · 360×20 · “Arimo Bold · 57.3/69 · -1.15 tracking”
          - **tokens: scale/h2** · `TEXT` · 360×20 · “tokens: scale/h2”
        - **Sample** · `FRAME` · 848×69 · vertical stack · 1 children
          - **Hello!** · `TEXT` · 848×69 · “Hello!”
      - **Type / Scale/Heading/H3** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Heading/H3** · `TEXT` · 360×20 · “Heading/H3”
          - **Arimo Bold · 47.8/57 · -0.96 tracking** · `TEXT` · 360×20 · “Arimo Bold · 47.8/57 · -0.96 tracking”
          - **tokens: scale/h3** · `TEXT` · 360×20 · “tokens: scale/h3”
        - **Sample** · `FRAME` · 848×58 · vertical stack · 1 children
          - **Hello!** · `TEXT` · 848×58 · “Hello!”
      - **Type / Scale/Heading/H4** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Heading/H4** · `TEXT` · 360×20 · “Heading/H4”
          - **Arimo Bold · 39.8/48** · `TEXT` · 360×20 · “Arimo Bold · 39.8/48”
          - **tokens: scale/h4** · `TEXT` · 360×20 · “tokens: scale/h4”
        - **Sample** · `FRAME` · 848×48 · vertical stack · 1 children
          - **Hello!** · `TEXT` · 848×48 · “Hello!”
      - **Type / Scale/Heading/H5** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Heading/H5** · `TEXT` · 360×20 · “Heading/H5”
          - **Arimo Bold · 33.2/40** · `TEXT` · 360×20 · “Arimo Bold · 33.2/40”
          - **tokens: scale/h5** · `TEXT` · 360×20 · “tokens: scale/h5”
        - **Sample** · `FRAME` · 848×40 · vertical stack · 1 children
          - **Hello!** · `TEXT` · 848×40 · “Hello!”
    - **Subgroup / Body** · `FRAME` · 1232×256 · vertical stack, gap 16px · 4 children
      - **Body** · `TEXT` · 1232×16 · “Body”
      - **Type / Scale/Body/Regular** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Body/Regular** · `TEXT` · 360×20 · “Body/Regular”
          - **Source Sans 3 Regular · 16/24** · `TEXT` · 360×20 · “Source Sans 3 Regular · 16/24”
          - **tokens: scale/body** · `TEXT` · 360×20 · “tokens: scale/body”
        - **Sample** · `FRAME` · 848×24 · vertical stack · 1 children
          - **I love making things that people actually want to use.** · `TEXT` · 848×24 · “I love making things that people actually want to use.”
      - **Type / Scale/Body/Strong** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Body/Strong** · `TEXT` · 360×20 · “Body/Strong”
          - **Source Sans 3 Bold · 16/24** · `TEXT` · 360×20 · “Source Sans 3 Bold · 16/24”
          - **tokens: scale/body** · `TEXT` · 360×20 · “tokens: scale/body”
        - **Sample** · `FRAME` · 848×24 · vertical stack · 1 children
          - **I love making things that people actually want to use.** · `TEXT` · 848×24 · “I love making things that people actually want to use.”
      - **Type / Scale/Body/Small** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Body/Small** · `TEXT` · 360×20 · “Body/Small”
          - **Source Sans 3 Regular · 14/20** · `TEXT` · 360×20 · “Source Sans 3 Regular · 14/20”
          - **tokens: scale/body-small** · `TEXT` · 360×20 · “tokens: scale/body-small”
        - **Sample** · `FRAME` · 848×20 · vertical stack · 1 children
          - **I love making things that people actually want to use.** · `TEXT` · 848×20 · “I love making things that people actually want to use.”
    - **Subgroup / Label** · `FRAME` · 1232×96 · vertical stack, gap 16px · 2 children
      - **Label** · `TEXT` · 1232×16 · “Label”
      - **Type / Scale/Label/Overline** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Label/Overline** · `TEXT` · 360×20 · “Label/Overline”
          - **Source Sans 3 Regular · 11/15 · 0.66 tracking · UPPER** · `TEXT` · 360×20 · “Source Sans 3 Regular · 11/15 · 0.66 tracking · UPPER”
          - **tokens: scale/overline** · `TEXT` · 360×20 · “tokens: scale/overline”
        - **Sample** · `FRAME` · 848×16 · vertical stack · 1 children
          - **Concept to shipped tool** · `TEXT` · 848×16 · “Concept to shipped tool”
  - **Group / Component styles** · `FRAME` · 1312×1328 · vertical stack, gap 32px, padding 40px · 7 children
    - **Group Header** · `FRAME` · 1232×80 · vertical stack, gap 8px · 2 children
      - **Component styles** · `TEXT` · 1232×48 · “Component styles”
      - **11 styles for nav, cards, tags, buttons, tables and stats.** · `TEXT` · 1232×24 · “11 styles for nav, cards, tags, buttons, tables and stats.”
    - **Subgroup / Tag** · `FRAME` · 1232×96 · vertical stack, gap 16px · 2 children
      - **Tag** · `TEXT` · 1232×16 · “Tag”
      - **Type / Component/Tag/Label** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Tag/Label** · `TEXT` · 360×20 · “Tag/Label”
          - **Source Sans 3 SemiBold · 12/12 · UPPER** · `TEXT` · 360×20 · “Source Sans 3 SemiBold · 12/12 · UPPER”
          - **tokens: component/tag** · `TEXT` · 360×20 · “tokens: component/tag”
        - **Sample** · `FRAME` · 848×12 · vertical stack · 1 children
          - **UX** · `TEXT` · 848×12 · “UX”
    - **Subgroup / Button** · `FRAME` · 1232×96 · vertical stack, gap 16px · 2 children
      - **Button** · `TEXT` · 1232×16 · “Button”
      - **Type / Component/Button/Label** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Button/Label** · `TEXT` · 360×20 · “Button/Label”
          - **Source Sans 3 SemiBold · 15/20** · `TEXT` · 360×20 · “Source Sans 3 SemiBold · 15/20”
          - **tokens: component/button** · `TEXT` · 360×20 · “tokens: component/button”
        - **Sample** · `FRAME` · 848×20 · vertical stack · 1 children
          - **Back to projects** · `TEXT` · 848×20 · “Back to projects”
    - **Subgroup / Card** · `FRAME` · 1232×336 · vertical stack, gap 16px · 5 children
      - **Card** · `TEXT` · 1232×16 · “Card”
      - **Type / Component/Card/Title** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Card/Title** · `TEXT` · 360×20 · “Card/Title”
          - **Arimo Bold · 16/36** · `TEXT` · 360×20 · “Arimo Bold · 16/36”
          - **tokens: component/card** · `TEXT` · 360×20 · “tokens: component/card”
        - **Sample** · `FRAME` · 848×24 · vertical stack · 1 children
          - **Client Proofing Gallery** · `TEXT` · 848×24 · “Client Proofing Gallery”
      - **Type / Component/Card/Company** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Card/Company** · `TEXT` · 360×20 · “Card/Company”
          - **Arimo Regular · 16/16 · 0.15 tracking** · `TEXT` · 360×20 · “Arimo Regular · 16/16 · 0.15 tracking”
          - **tokens: component/card** · `TEXT` · 360×20 · “tokens: component/card”
        - **Sample** · `FRAME` · 848×16 · vertical stack · 1 children
          - **Infinityspiral** · `TEXT` · 848×16 · “Infinityspiral”
      - **Type / Component/Card/Impact** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Card/Impact** · `TEXT` · 360×20 · “Card/Impact”
          - **Source Sans 3 Regular · 16/24** · `TEXT` · 360×20 · “Source Sans 3 Regular · 16/24”
          - **tokens: scale/body** · `TEXT` · 360×20 · “tokens: scale/body”
        - **Sample** · `FRAME` · 848×24 · vertical stack · 1 children
          - **I love making things that people actually want to use.** · `TEXT` · 848×24 · “I love making things that people actually want to use.”
      - **Type / Component/Card/Impact Strong** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Card/Impact Strong** · `TEXT` · 360×20 · “Card/Impact Strong”
          - **Source Sans 3 Bold · 16/24** · `TEXT` · 360×20 · “Source Sans 3 Bold · 16/24”
          - **tokens: scale/body** · `TEXT` · 360×20 · “tokens: scale/body”
        - **Sample** · `FRAME` · 848×24 · vertical stack · 1 children
          - **I love making things that people actually want to use.** · `TEXT` · 848×24 · “I love making things that people actually want to use.”
    - **Subgroup / Nav** · `FRAME` · 1232×256 · vertical stack, gap 16px · 4 children
      - **Nav** · `TEXT` · 1232×16 · “Nav”
      - **Type / Component/Nav/Wordmark** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Nav/Wordmark** · `TEXT` · 360×20 · “Nav/Wordmark”
          - **Source Sans 3 Bold · 24/20 · -0.26 tracking** · `TEXT` · 360×20 · “Source Sans 3 Bold · 24/20 · -0.26 tracking”
          - **tokens: component/nav** · `TEXT` · 360×20 · “tokens: component/nav”
        - **Sample** · `FRAME` · 848×20 · vertical stack · 1 children
          - **Christopher Norton** · `TEXT` · 848×20 · “Christopher Norton”
      - **Type / Component/Nav/Link** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Nav/Link** · `TEXT` · 360×20 · “Nav/Link”
          - **Source Sans 3 Bold · 16/20** · `TEXT` · 360×20 · “Source Sans 3 Bold · 16/20”
          - **tokens: component/nav** · `TEXT` · 360×20 · “tokens: component/nav”
        - **Sample** · `FRAME` · 848×20 · vertical stack · 1 children
          - **Projects** · `TEXT` · 848×20 · “Projects”
      - **Type / Component/Nav/Section Link** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Nav/Section Link** · `TEXT` · 360×20 · “Nav/Section Link”
          - **DM Sans Medium · 14/20** · `TEXT` · 360×20 · “DM Sans Medium · 14/20”
          - **tokens: scale/body-small** · `TEXT` · 360×20 · “tokens: scale/body-small”
        - **Sample** · `FRAME` · 848×20 · vertical stack · 1 children
          - **Projects** · `TEXT` · 848×20 · “Projects”
    - **Subgroup / Table** · `FRAME` · 1232×96 · vertical stack, gap 16px · 2 children
      - **Table** · `TEXT` · 1232×16 · “Table”
      - **Type / Component/Table/Header** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Table/Header** · `TEXT` · 360×20 · “Table/Header”
          - **Source Sans 3 Bold · 11/15 · 0.66 tracking · UPPER** · `TEXT` · 360×20 · “Source Sans 3 Bold · 11/15 · 0.66 tracking · UPPER”
          - **tokens: scale/overline** · `TEXT` · 360×20 · “tokens: scale/overline”
        - **Sample** · `FRAME` · 848×16 · vertical stack · 1 children
          - **Concept to shipped tool** · `TEXT` · 848×16 · “Concept to shipped tool”
    - **Subgroup / Stat** · `FRAME` · 1232×96 · vertical stack, gap 16px · 2 children
      - **Stat** · `TEXT` · 1232×16 · “Stat”
      - **Type / Component/Stat/Number** · `FRAME` · 1232×64 · horizontal row, gap 24px · 2 children
        - **Meta** · `FRAME` · 360×64 · vertical stack, gap 2px · 3 children
          - **Stat/Number** · `TEXT` · 360×20 · “Stat/Number”
          - **Source Sans 3 Bold · 24/24** · `TEXT` · 360×20 · “Source Sans 3 Bold · 24/24”
          - **tokens: component/stat** · `TEXT` · 360×20 · “tokens: component/stat”
        - **Sample** · `FRAME` · 848×24 · vertical stack · 1 children
          - **3 days** · `TEXT` · 848×24 · “3 days”
- **Foundations / Spacing** · `FRAME` · 1440×1844 · vertical stack, gap 40px, padding 64px · 3 children
  - **Section Header** · `FRAME` · 800×112 · vertical stack, gap 16px · 2 children
    - **Spacing** · `TEXT` · 800×48 · “Spacing”
    - **An 8px system. Each value is a straight row of 8px blocks at true size. The row's width is bound to the token, so changing a token changes its block count.** · `TEXT` · 800×48 · “An 8px system. Each value is a straight row of 8px blocks at true size. The row'”
  - **Legend** · `FRAME` · 296×20 · horizontal row, gap 12px · 2 children
    - **Unit** · `FRAME` · 8×8 · horizontal row · 1 children
      - **Block** · `FRAME` · 8×8 · vertical stack
    - **1 block = 8px. A 4px value shows as half a block.** · `TEXT` · 276×20 · “1 block = 8px. A 4px value shows as half a block.”
  - **Spacing Grid** · `FRAME` · 1312×1504 · horizontal row, gap 24px · 12 children
    - **Space Group / inset** · `FRAME` · 421×400 · vertical stack, gap 16px, padding 24px · 7 children
      - **inset** · `TEXT` · 373×16 · “inset”
      - **Space / space/inset/xs** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **inset/xs** · `TEXT` · 200×20 · “inset/xs”
          - **4px · 0.5 block** · `TEXT` · 200×20 · “4px · 0.5 block”
        - **Bar** · `FRAME` · 4×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/inset/sm** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **inset/sm** · `TEXT` · 200×20 · “inset/sm”
          - **8px · 1 block** · `TEXT` · 200×20 · “8px · 1 block”
        - **Bar** · `FRAME` · 8×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/inset/md** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **inset/md** · `TEXT` · 200×20 · “inset/md”
          - **16px · 2 blocks** · `TEXT` · 200×20 · “16px · 2 blocks”
        - **Bar** · `FRAME` · 16×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/inset/lg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **inset/lg** · `TEXT` · 200×20 · “inset/lg”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/inset/xl** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **inset/xl** · `TEXT` · 200×20 · “inset/xl”
          - **40px · 5 blocks** · `TEXT` · 200×20 · “40px · 5 blocks”
        - **Bar** · `FRAME` · 40×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/inset/2xl** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **inset/2xl** · `TEXT` · 200×20 · “inset/2xl”
          - **64px · 8 blocks** · `TEXT` · 200×20 · “64px · 8 blocks”
        - **Bar** · `FRAME` · 64×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / gap** · `FRAME` · 421×400 · vertical stack, gap 16px, padding 24px · 7 children
      - **gap** · `TEXT` · 373×16 · “gap”
      - **Space / space/gap/xs** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **gap/xs** · `TEXT` · 200×20 · “gap/xs”
          - **4px · 0.5 block** · `TEXT` · 200×20 · “4px · 0.5 block”
        - **Bar** · `FRAME` · 4×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/gap/sm** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **gap/sm** · `TEXT` · 200×20 · “gap/sm”
          - **8px · 1 block** · `TEXT` · 200×20 · “8px · 1 block”
        - **Bar** · `FRAME` · 8×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/gap/md** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **gap/md** · `TEXT` · 200×20 · “gap/md”
          - **16px · 2 blocks** · `TEXT` · 200×20 · “16px · 2 blocks”
        - **Bar** · `FRAME` · 16×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/gap/lg** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **gap/lg** · `TEXT` · 200×20 · “gap/lg”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/gap/xl** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **gap/xl** · `TEXT` · 200×20 · “gap/xl”
          - **40px · 5 blocks** · `TEXT` · 200×20 · “40px · 5 blocks”
        - **Bar** · `FRAME` · 40×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/gap/2xl** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **gap/2xl** · `TEXT` · 200×20 · “gap/2xl”
          - **80px · 10 blocks** · `TEXT` · 200×20 · “80px · 10 blocks”
        - **Bar** · `FRAME` · 80×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / section** · `FRAME` · 421×288 · vertical stack, gap 16px, padding 24px · 5 children
      - **section** · `TEXT` · 373×16 · “section”
      - **Space / space/section/x** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **section/x** · `TEXT` · 200×20 · “section/x”
          - **112px · 14 blocks** · `TEXT` · 200×20 · “112px · 14 blocks”
        - **Bar** · `FRAME` · 112×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/section/y** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **section/y** · `TEXT` · 200×20 · “section/y”
          - **80px · 10 blocks** · `TEXT` · 200×20 · “80px · 10 blocks”
        - **Bar** · `FRAME` · 80×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/section/x-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **section/x-mobile** · `TEXT` · 200×20 · “section/x-mobile”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/section/y-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **section/y-mobile** · `TEXT` · 200×20 · “section/y-mobile”
          - **16px · 2 blocks** · `TEXT` · 200×20 · “16px · 2 blocks”
        - **Bar** · `FRAME` · 16×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / hero** · `FRAME` · 421×288 · vertical stack, gap 16px, padding 24px · 5 children
      - **hero** · `TEXT` · 373×16 · “hero”
      - **Space / space/hero/x** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero/x** · `TEXT` · 200×20 · “hero/x”
          - **128px · 16 blocks** · `TEXT` · 200×20 · “128px · 16 blocks”
        - **Bar** · `FRAME` · 128×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/hero/top** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero/top** · `TEXT` · 200×20 · “hero/top”
          - **128px · 16 blocks** · `TEXT` · 200×20 · “128px · 16 blocks”
        - **Bar** · `FRAME` · 128×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/hero/bottom** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero/bottom** · `TEXT` · 200×20 · “hero/bottom”
          - **64px · 8 blocks** · `TEXT` · 200×20 · “64px · 8 blocks”
        - **Bar** · `FRAME` · 64×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/hero/mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero/mobile** · `TEXT` · 200×20 · “hero/mobile”
          - **16px · 2 blocks** · `TEXT` · 200×20 · “16px · 2 blocks”
        - **Bar** · `FRAME` · 16×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / hero-card** · `FRAME` · 421×400 · vertical stack, gap 16px, padding 24px · 7 children
      - **hero-card** · `TEXT` · 373×16 · “hero-card”
      - **Space / space/hero-card/x** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero-card/x** · `TEXT` · 200×20 · “hero-card/x”
          - **64px · 8 blocks** · `TEXT` · 200×20 · “64px · 8 blocks”
        - **Bar** · `FRAME` · 64×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/hero-card/top** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero-card/top** · `TEXT` · 200×20 · “hero-card/top”
          - **64px · 8 blocks** · `TEXT` · 200×20 · “64px · 8 blocks”
        - **Bar** · `FRAME` · 64×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/hero-card/bottom** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero-card/bottom** · `TEXT` · 200×20 · “hero-card/bottom”
          - **80px · 10 blocks** · `TEXT` · 200×20 · “80px · 10 blocks”
        - **Bar** · `FRAME` · 80×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/hero-card/top-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero-card/top-mobile** · `TEXT` · 200×20 · “hero-card/top-mobile”
          - **44px · 5.5 block** · `TEXT` · 200×20 · “44px · 5.5 block”
        - **Bar** · `FRAME` · 44×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/hero-card/x-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero-card/x-mobile** · `TEXT` · 200×20 · “hero-card/x-mobile”
          - **32px · 4 blocks** · `TEXT` · 200×20 · “32px · 4 blocks”
        - **Bar** · `FRAME` · 32×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/hero-card/bottom-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **hero-card/bottom-mobile** · `TEXT` · 200×20 · “hero-card/bottom-mobile”
          - **32px · 4 blocks** · `TEXT` · 200×20 · “32px · 4 blocks”
        - **Bar** · `FRAME` · 32×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / nav** · `FRAME` · 421×232 · vertical stack, gap 16px, padding 24px · 4 children
      - **nav** · `TEXT` · 373×16 · “nav”
      - **Space / space/nav/x** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **nav/x** · `TEXT` · 200×20 · “nav/x”
          - **32px · 4 blocks** · `TEXT` · 200×20 · “32px · 4 blocks”
        - **Bar** · `FRAME` · 32×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/nav/x-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **nav/x-mobile** · `TEXT` · 200×20 · “nav/x-mobile”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/nav/gap** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **nav/gap** · `TEXT` · 200×20 · “nav/gap”
          - **32px · 4 blocks** · `TEXT` · 200×20 · “32px · 4 blocks”
        - **Bar** · `FRAME` · 32×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / card** · `FRAME` · 421×288 · vertical stack, gap 16px, padding 24px · 5 children
      - **card** · `TEXT` · 373×16 · “card”
      - **Space / space/card/x** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **card/x** · `TEXT` · 200×20 · “card/x”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/card/top** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **card/top** · `TEXT` · 200×20 · “card/top”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/card/bottom** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **card/bottom** · `TEXT` · 200×20 · “card/bottom”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/card/header-bottom** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **card/header-bottom** · `TEXT` · 200×20 · “card/header-bottom”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / mobile** · `FRAME` · 421×176 · vertical stack, gap 16px, padding 24px · 3 children
      - **mobile** · `TEXT` · 373×16 · “mobile”
      - **Space / space/mobile/x** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **mobile/x** · `TEXT` · 200×20 · “mobile/x”
          - **16px · 2 blocks** · `TEXT` · 200×20 · “16px · 2 blocks”
        - **Bar** · `FRAME` · 16×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/mobile/section-y** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **mobile/section-y** · `TEXT` · 200×20 · “mobile/section-y”
          - **40px · 5 blocks** · `TEXT` · 200×20 · “40px · 5 blocks”
        - **Bar** · `FRAME` · 40×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / burger** · `FRAME` · 421×232 · vertical stack, gap 16px, padding 24px · 4 children
      - **burger** · `TEXT` · 373×16 · “burger”
      - **Space / space/burger/gap** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **burger/gap** · `TEXT` · 200×20 · “burger/gap”
          - **6px · 0.75 block** · `TEXT` · 200×20 · “6px · 0.75 block”
        - **Bar** · `FRAME` · 6×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/burger/y** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **burger/y** · `TEXT` · 200×20 · “burger/y”
          - **10px · 1.25 block** · `TEXT` · 200×20 · “10px · 1.25 block”
        - **Bar** · `FRAME` · 10×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/burger/x** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **burger/x** · `TEXT` · 200×20 · “burger/x”
          - **8px · 1 block** · `TEXT` · 200×20 · “8px · 1 block”
        - **Bar** · `FRAME` · 8×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / stack** · `FRAME` · 421×176 · vertical stack, gap 16px, padding 24px · 3 children
      - **stack** · `TEXT` · 373×16 · “stack”
      - **Space / space/stack/paragraph** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **stack/paragraph** · `TEXT` · 200×20 · “stack/paragraph”
          - **32px · 4 blocks** · `TEXT` · 200×20 · “32px · 4 blocks”
        - **Bar** · `FRAME` · 32×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/stack/tight** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **stack/tight** · `TEXT` · 200×20 · “stack/tight”
          - **4px · 0.5 block** · `TEXT` · 200×20 · “4px · 0.5 block”
        - **Bar** · `FRAME` · 4×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / cell** · `FRAME` · 421×120 · vertical stack, gap 16px, padding 24px · 2 children
      - **cell** · `TEXT` · 373×16 · “cell”
      - **Space / space/cell/x** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **cell/x** · `TEXT` · 200×20 · “cell/x”
          - **12px · 1.5 block** · `TEXT` · 200×20 · “12px · 1.5 block”
        - **Bar** · `FRAME` · 12×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
    - **Space Group / prose** · `FRAME` · 421×344 · vertical stack, gap 16px, padding 24px · 6 children
      - **prose** · `TEXT` · 373×16 · “prose”
      - **Space / space/prose/paragraph** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **prose/paragraph** · `TEXT` · 200×20 · “prose/paragraph”
          - **16px · 2 blocks** · `TEXT` · 200×20 · “16px · 2 blocks”
        - **Bar** · `FRAME` · 16×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/prose/label** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **prose/label** · `TEXT` · 200×20 · “prose/label”
          - **8px · 1 block** · `TEXT` · 200×20 · “8px · 1 block”
        - **Bar** · `FRAME` · 8×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/prose/list-item** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **prose/list-item** · `TEXT` · 200×20 · “prose/list-item”
          - **8px · 1 block** · `TEXT` · 200×20 · “8px · 1 block”
        - **Bar** · `FRAME` · 8×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/prose/block** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **prose/block** · `TEXT` · 200×20 · “prose/block”
          - **40px · 5 blocks** · `TEXT` · 200×20 · “40px · 5 blocks”
        - **Bar** · `FRAME` · 40×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16
      - **Space / space/prose/block-mobile** · `FRAME` · 373×40 · horizontal row, gap 16px · 2 children
        - **Names** · `FRAME` · 200×40 · vertical stack · 2 children
          - **prose/block-mobile** · `TEXT` · 200×20 · “prose/block-mobile”
          - **24px · 3 blocks** · `TEXT` · 200×20 · “24px · 3 blocks”
        - **Bar** · `FRAME` · 24×8 · horizontal row · 16 children
          - **Block** · `FRAME` · 8×8 · vertical stack · ×16

### Page: Components

_35 top-level frame(s)_

- **Tag** · `COMPONENT_SET` · 528×25 · 7 children
  - **Type=UX** · `COMPONENT` · 33×22 · horizontal row, padding 4/8/4/8px · 1 children
    - **Label** · `TEXT` · 15×12 · “UX”
- **Icon/Industry/B2B** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 35×33
- **Icon/Industry/B2C** · `COMPONENT` · 42×42 · 1 children
  - **Clip path group** · `GROUP` · 42×42 · 2 children
    - **clip0_2001_69** · `GROUP` · 42×42 · 1 children
      - **Vector** · `VECTOR` · 42×42
    - **Group** · `GROUP` · 42×42 · 1 children
      - **Vector** · `VECTOR` · 42×42
- **Icon/Industry/SaaS** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 39×28
- **Icon/Industry/Ai-LLM** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 37×37
- **Icon/Industry/Legacy** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 35×35
- **Icon/Industry/Aerospace** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 30×30
- **Icon/Industry/Agriculture** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 39×30
- **Icon/Industry/Content Management** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 39×35
- **Icon/Industry/Construction** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 39×28
- **Icon/Industry/Cyber Security** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 32×39
- **Icon/Industry/E-commerce** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 32×37
- **Icon/Industry/Fashion-Photo** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 35×32
- **Icon/Industry/Forestry** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 42×35
- **Icon/Industry/Life Sciences-Health** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 35×32
- **Icon/Industry/Marketing Operations** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 35×35
- **Icon/Industry/TV-Film** · `COMPONENT` · 42×42 · 1 children
  - **Vector** · `VECTOR` · 36×35
- **Logo Tile** · `COMPONENT` · 80×80 · vertical stack
- **Nav** · `COMPONENT_SET` · 1440×200 · 2 children
  - **Breakpoint=Desktop** · `COMPONENT` · 1440×60 · horizontal row · 1 children
    - **Inner** · `FRAME` · 1200×60 · horizontal row, padding 0/24/0/24px · 2 children
      - **Wordmark** · `TEXT` · 201×20 · “Christopher Norton”
      - **Actions** · `FRAME` · 204×40 · horizontal row, gap 32px · 3 children
        - **Link Home** · `TEXT` · 42×20 · “Home”
        - **Link Projects** · `TEXT` · 58×20 · “Projects”
        - **LinkedIn** · `FRAME` · 40×40 · vertical stack
- **Hero Card** · `COMPONENT_SET` · 600×767 · 2 children
  - **Breakpoint=Desktop** · `COMPONENT` · 600×442 · vertical stack, gap 16px, padding 64/64/80/64px · 3 children
    - **Heading** · `TEXT` · 472×58 · “Hello!”
    - **Copy** · `FRAME` · 472×224 · vertical stack, gap 32px · 2 children
      - **Bio** · `TEXT` · 472×168 · “I'm a Senior Product UX Designer who's spent 15+ years making complex enterprise”
      - **Tagline** · `TEXT` · 472×24 · “I love making things that people actually want to use.”
    - **Avatar** · `FRAME` · 197×183 · vertical stack
- **Bubble** · `COMPONENT_SET` · 1200×312 · 2 children
  - **Breakpoint=Desktop** · `COMPONENT` · 1200×260 · vertical stack, padding 80/112/80/112px · 1 children
    - **Content** · `SLOT` · 976×100 · vertical stack, gap 40px, padding 40px
- **Section** · `COMPONENT_SET` · 1440×2456 · 16 children
  - **Background=Light-1, Breakpoint=Desktop** · `COMPONENT` · 1440×260 · vertical stack, padding 80/112/80/112px · 1 children
    - **Content** · `SLOT` · 1216×100 · vertical stack, gap 40px, padding 40px
- **Project Card** · `COMPONENT_SET` · 6192×549 · 19 children
  - **Brand=Color Compare, Side=Front** · `COMPONENT` · 347×640 · vertical stack, gap 16px, padding 24px · 3 children
    - **Preview** · `FRAME` · 283×254 · vertical stack · 1 children
      - **App Icon** · `FRAME` · 152×152
    - **Header** · `FRAME` · 283×146 · vertical stack, padding 16/0/24/0px · 4 children
      - **Company** · `TEXT` · 283×16 · “InfinitySpiral”
      - **Title** · `TEXT` · 283×24 · “Color Compare”
      - **Subtitle** · `FRAME` · 283×30 · vertical stack, padding 2/0/8/0px · 1 children
        - **Subtitle** · `TEXT` · 283×20 · “Windows Software”
      - **Tags** · `FRAME` · 283×36 · horizontal row, gap 4px · 4 children
        - **Tag** · `INSTANCE` · 33×22 · horizontal row, padding 4/8/4/8px · instance of Tag
        - **Tag** · `INSTANCE` · 30×22 · horizontal row, padding 4/8/4/8px · instance of Tag
        - **Tag** · `INSTANCE` · 39×22 · horizontal row, padding 4/8/4/8px · instance of Tag
        - **Tag** · `INSTANCE` · 29×22 · horizontal row, padding 4/8/4/8px · instance of Tag
    - **Impact** · `TEXT` · 283×144 · “Impact: Built a live HSL color readout that floats on top of Capture One, so I c”
- **Icon/UI/Chevron Left** · `COMPONENT` · 20×32 · 1 children
  - **Vector** · `VECTOR` · 14×24
- **Project Header** · `COMPONENT` · 560×226 · vertical stack, gap 40px · 2 children
  - **Back Button** · `INSTANCE` · 117×52 · horizontal row, gap 8px, padding 8/16/8/16px · instance of Back Button
  - **Title Block** · `FRAME` · 560×226 · vertical stack · 4 children
    - **Title** · `TEXT` · 560×138 · “Client Proofing Gallery”
    - **Subtitle** · `TEXT` · 560×24 · “Photography Client Selection Tool”
    - **Category** · `FRAME` · 137×28 · vertical stack, padding 0/0/8/0px · 1 children
      - **Category** · `TEXT` · 137×20 · “Ecom Signoff/Checkout”
    - **Tags** · `SLOT` · 560×36 · horizontal row, gap 4px · 5 children
      - **Tag** · `INSTANCE` · 33×22 · horizontal row, padding 4/8/4/8px · instance of Tag
      - **Tag** · `INSTANCE` · 30×22 · horizontal row, padding 4/8/4/8px · instance of Tag
      - **Tag** · `INSTANCE` · 40×22 · horizontal row, padding 4/8/4/8px · instance of Tag
      - **Tag** · `INSTANCE` · 39×22 · horizontal row, padding 4/8/4/8px · instance of Tag
      - **Tag** · `INSTANCE` · 29×22 · horizontal row, padding 4/8/4/8px · instance of Tag
- **Stat Cell** · `COMPONENT` · 224×76 · vertical stack, gap 4px, padding 16px · 2 children
  - **Number** · `TEXT` · 192×24 · “3 days”
  - **Label** · `TEXT` · 192×16 · “Concept to shipped tool”
- **Stat Row** · `COMPONENT` · 896×109 · horizontal row · 1 children
  - **Cells** · `SLOT` · 894×107 · horizontal row · 4 children
    - **Stat Cell** · `INSTANCE` · 224×76 · vertical stack, gap 4px, padding 16px · instance of Stat Cell · ×2
    - **Stat Cell** · `INSTANCE` · 224×91 · vertical stack, gap 4px, padding 16px · instance of Stat Cell
    - **Stat Cell** · `INSTANCE` · 224×107 · vertical stack, gap 4px, padding 16px · instance of Stat Cell
- **Info Box** · `COMPONENT` · 560×90 · vertical stack, gap 8px, padding 16px · 2 children
  - **Title** · `TEXT` · 526×24 · “The core advantage over a Figma handoff”
  - **Body** · `TEXT` · 526×24 · “Supporting copy for the callout goes here.”
- **Image + Caption** · `COMPONENT` · 896×708 · vertical stack, gap 16px · 2 children
  - **Image** · `FRAME` · 896×672 · vertical stack
  - **Caption** · `TEXT` · 896×20 · “First iteration for initial testing.”
- **List Item** · `COMPONENT` · 536×24 · horizontal row, gap 8px · 2 children
  - **Marker** · `FRAME` · 6×24 · horizontal row · 1 children
    - **Bullet** · `FRAME` · 6×6 · vertical stack
  - **Text** · `TEXT` · 522×24 · “Unsolicited purchase interest from other photographers”
- **Back Button** · `COMPONENT_SET` · 124×144 · 2 children
  - **State=Default** · `COMPONENT` · 117×52 · horizontal row, gap 8px, padding 8/16/8/16px · 2 children
    - **Icon** · `INSTANCE` · 20×32 · instance of Icon
    - **Label** · `TEXT` · 53×20 · “Projects”
- **Table Cell** · `COMPONENT_SET` · 234×171 · 3 children
  - **Type=Header** · `COMPONENT` · 234×32 · horizontal row, padding 8/12/8/12px · 1 children
    - **Label** · `TEXT` · 210×16 · “Adobe Lightroom”
- **Section Nav Link** · `COMPONENT_SET` · 232×106 · 4 children
  - **State=Active, Label=Shown** · `COMPONENT` · 232×36 · horizontal row, gap 8px, padding 8px · 2 children
    - **Dot Slot** · `FRAME` · 10×6 · horizontal row, padding 0/2/0/2px · 1 children
      - **Dot** · `FRAME` · 6×6 · vertical stack
    - **Label** · `TEXT` · 198×20 · “Overview”
- **Section Nav** · `COMPONENT_SET` · 325×198 · horizontal row, gap 40px · 2 children
  - **State=Expanded** · `COMPONENT` · 249×198 · vertical stack, padding 8px · 1 children
    - **Links** · `SLOT` · 231×180 · vertical stack · 5 children
      - **Section Nav Link** · `INSTANCE` · 231×36 · horizontal row, gap 8px, padding 8px · instance of Section Nav Link · ×5
- **Feature Item** · `COMPONENT_SET` · 488×74 · horizontal row, gap 24px, padding 16px · 2 children
  - **Breakpoint=Desktop** · `COMPONENT` · 216×42 · horizontal row, gap 8px · 2 children
    - **Icon** · `INSTANCE` · 42×42 · instance of Icon
    - **Text** · `FRAME` · 166×39 · vertical stack, gap 2px · 2 children
      - **Label** · `TEXT` · 166×21 · “B2B”
      - **Client** · `TEXT` · 166×16 · “Client”

### Page: Homepage

_2 top-level frame(s)_

- **Homepage / Desktop** · `FRAME` · 1440×3839 · vertical stack · 5 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Hero** · `FRAME` · 1440×729 · vertical stack, padding 128/128/64/128px · 1 children
    - **Hero Card Margin** · `FRAME` · 600×538 · vertical stack, padding 32/0/64/0px · 1 children
      - **Hero Card** · `INSTANCE` · 600×442 · vertical stack, gap 16px, padding 64/64/80/64px · instance of Hero Card
  - **Experience** · `FRAME` · 1440×790 · vertical stack, padding 80/0/80/0px · 1 children
    - **Experience Bubble** · `INSTANCE` · 1200×630 · vertical stack, padding 80/112/80/112px · instance of Experience Bubble
  - **Industries & Domains** · `INSTANCE` · 1440×676 · vertical stack, padding 80/112/80/112px · instance of Industries & Domains
  - **Projects** · `INSTANCE` · 1440×1584 · vertical stack, padding 80/112/80/112px · instance of Projects
- **Homepage / Mobile** · `FRAME` · 375×6327 · vertical stack · 5 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Hero** · `FRAME` · 375×588 · vertical stack, padding 16px · 1 children
    - **Hero Card Margin** · `FRAME` · 343×556 · vertical stack, padding 32/0/24/0px · 1 children
      - **Hero Card** · `INSTANCE` · 343×500 · vertical stack, gap 16px, padding 44/32/32/32px · instance of Hero Card
  - **Experience** · `FRAME` · 375×852 · vertical stack, padding 16/0/40/0px · 1 children
    - **Experience Bubble** · `INSTANCE` · 343×796 · vertical stack, padding 16/24/16/24px · instance of Experience Bubble
  - **Industries & Domains** · `INSTANCE` · 375×659 · vertical stack, padding 16/24/16/24px · instance of Industries & Domains
  - **Projects** · `INSTANCE` · 375×4168 · vertical stack, padding 16/24/16/24px · instance of Projects

### Page: Aprimo DAM Search

_2 top-level frame(s)_

- **Aprimo DAM Search / Desktop** · `FRAME` · 1440×15885 · vertical stack · 17 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Overview wrap** · `FRAME` · 1440×1402 · vertical stack, padding 80/0/0/0px · 1 children
    - **Overview** · `INSTANCE` · 1200×1322 · vertical stack, padding 80/112/80/112px · instance of Overview
  - **Context wrap** · `FRAME` · 1440×693 · vertical stack, padding 80/0/0/0px · 1 children
    - **Context · Dark-2** · `INSTANCE` · 1440×613 · vertical stack, padding 80/112/80/112px · instance of Context · Dark-2
  - **Section · Light-3** · `INSTANCE` · 1440×757 · vertical stack, padding 80/112/80/112px · instance of Section · Light-3
  - **Section · Light-2** · `INSTANCE` · 1440×530 · vertical stack, padding 80/112/80/112px · instance of Section · Light-2
  - **Section · White** · `INSTANCE` · 1440×1106 · vertical stack, padding 80/112/80/112px · instance of Section · White
  - **Thinking · Light-1** · `INSTANCE` · 1440×732 · vertical stack, padding 80/112/80/112px · instance of Thinking · Light-1
  - **Section · Dark-3** · `INSTANCE` · 1440×614 · vertical stack, padding 80/112/80/112px · instance of Section · Dark-3
  - **Section · White** · `INSTANCE` · 1440×1904 · vertical stack, padding 80/112/80/112px · instance of Section · White
  - **Quick Wins · Light-2** · `INSTANCE` · 1440×1195 · vertical stack, padding 80/112/80/112px · instance of Quick Wins · Light-2
  - **Solutioning · Dark-3** · `INSTANCE` · 1440×930 · vertical stack, padding 80/112/80/112px · instance of Solutioning · Dark-3
  - **Section · Light-1** · `INSTANCE` · 1440×582 · vertical stack, padding 80/112/80/112px · instance of Section · Light-1
  - **Bubble wrap** · `FRAME` · 1440×1590 · vertical stack, padding 80/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 1200×1510 · vertical stack, padding 80/112/80/112px · instance of Bubble
  - **Bubble wrap** · `FRAME` · 1440×1486 · vertical stack, padding 80/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 1200×1406 · vertical stack, padding 80/112/80/112px · instance of Bubble
  - **Bubble wrap** · `FRAME` · 1440×1045 · vertical stack, padding 80/0/0/0px · 1 children
    - **Section · White** · `INSTANCE` · 1440×965 · vertical stack, padding 80/112/80/112px · instance of Section · White
  - **Results · Light-1** · `INSTANCE` · 1440×476 · vertical stack, padding 80/112/80/112px · instance of Results · Light-1
  - **Section · Light-2** · `INSTANCE` · 1440×784 · vertical stack, padding 80/112/80/112px · instance of Section · Light-2
- **Aprimo DAM Search / Mobile** · `FRAME` · 375×13309 · vertical stack · 17 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Overview wrap** · `FRAME` · 375×1053 · vertical stack, padding 40/0/0/0px · 1 children
    - **Overview** · `INSTANCE` · 343×1013 · vertical stack, padding 16/24/16/24px · instance of Overview
  - **Context wrap** · `FRAME` · 375×642 · vertical stack, padding 40/0/0/0px · 1 children
    - **Context · Dark-2** · `INSTANCE` · 375×602 · vertical stack, padding 16/24/16/24px · instance of Context · Dark-2
  - **Section · Light-3** · `INSTANCE` · 375×963 · vertical stack, padding 16/24/16/24px · instance of Section · Light-3
  - **Section · Light-2** · `INSTANCE` · 375×506 · vertical stack, padding 16/24/16/24px · instance of Section · Light-2
  - **Section · White** · `INSTANCE` · 375×787 · vertical stack, padding 16/24/16/24px · instance of Section · White
  - **Thinking · Light-1** · `INSTANCE` · 375×828 · vertical stack, padding 16/24/16/24px · instance of Thinking · Light-1
  - **Section · Dark-3** · `INSTANCE` · 375×597 · vertical stack, padding 16/24/16/24px · instance of Section · Dark-3
  - **Section · White** · `INSTANCE` · 375×1836 · vertical stack, padding 16/24/16/24px · instance of Section · White
  - **Quick Wins · Light-2** · `INSTANCE` · 375×947 · vertical stack, padding 16/24/16/24px · instance of Quick Wins · Light-2
  - **Solutioning · Dark-3** · `INSTANCE` · 375×537 · vertical stack, padding 16/24/16/24px · instance of Solutioning · Dark-3
  - **Section · Light-1** · `INSTANCE` · 375×460 · vertical stack, padding 16/24/16/24px · instance of Section · Light-1
  - **Bubble wrap** · `FRAME` · 375×1160 · vertical stack, padding 40/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 343×1120 · vertical stack, padding 16/24/16/24px · instance of Bubble
  - **Bubble wrap** · `FRAME` · 375×1035 · vertical stack, padding 40/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 343×995 · vertical stack, padding 16/24/16/24px · instance of Bubble
  - **Bubble wrap** · `FRAME` · 375×633 · vertical stack, padding 40/0/0/0px · 1 children
    - **Section · White** · `INSTANCE` · 375×593 · vertical stack, padding 16/24/16/24px · instance of Section · White
  - **Results · Light-1** · `INSTANCE` · 375×354 · vertical stack, padding 16/24/16/24px · instance of Results · Light-1
  - **Section · Light-2** · `INSTANCE` · 375×911 · vertical stack, padding 16/24/16/24px · instance of Section · Light-2

### Page: Client Proofing Gallery

_2 top-level frame(s)_

- **Client Proofing Gallery / Desktop** · `FRAME` · 1440×15921 · vertical stack · 2 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Bubble wrap** · `FRAME` · 1440×15861 · vertical stack, padding 80/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 1200×15781 · vertical stack, padding 80/112/80/112px · instance of Bubble
- **Client Proofing Gallery / Mobile** · `FRAME` · 375×15971 · vertical stack · 2 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Bubble wrap** · `FRAME` · 375×15911 · vertical stack, padding 40/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 343×15871 · vertical stack, padding 16/24/16/24px · instance of Bubble

### Page: Aquent

_2 top-level frame(s)_

- **Aquent / Desktop** · `FRAME` · 1440×10290 · vertical stack · 8 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Overview · White** · `INSTANCE` · 1440×1498 · vertical stack, padding 80/112/80/112px · instance of Overview · White
  - **Thinking · Light-1** · `INSTANCE` · 1440×732 · vertical stack, padding 80/112/80/112px · instance of Thinking · Light-1
  - **Section · Dark-3** · `INSTANCE` · 1440×540 · vertical stack, padding 80/112/80/112px · instance of Section · Dark-3
  - **Section · White** · `INSTANCE` · 1440×1335 · vertical stack, padding 80/112/80/112px · instance of Section · White
  - **Section · Dark-3** · `INSTANCE` · 1440×574 · vertical stack, padding 80/112/80/112px · instance of Section · Dark-3
  - **Solutions · White** · `INSTANCE` · 1440×5053 · vertical stack, padding 80/112/80/112px · instance of Solutions · White
  - **Validation · Light-1** · `INSTANCE` · 1440×498 · vertical stack, padding 80/112/80/112px · instance of Validation · Light-1
- **Aquent / Mobile** · `FRAME` · 375×10750 · vertical stack · 8 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Overview · White** · `INSTANCE` · 375×1713 · vertical stack, padding 16/24/16/24px · instance of Overview · White
  - **Thinking · Light-1** · `INSTANCE` · 375×820 · vertical stack, padding 16/24/16/24px · instance of Thinking · Light-1
  - **Section · Dark-3** · `INSTANCE` · 375×610 · vertical stack, padding 16/24/16/24px · instance of Section · Dark-3
  - **Section · White** · `INSTANCE` · 375×1523 · vertical stack, padding 16/24/16/24px · instance of Section · White
  - **Section · Dark-3** · `INSTANCE` · 375×476 · vertical stack, padding 16/24/16/24px · instance of Section · Dark-3
  - **Solutions · White** · `INSTANCE` · 375×4883 · vertical stack, padding 16/24/16/24px · instance of Solutions · White
  - **Validation · Light-1** · `INSTANCE` · 375×664 · vertical stack, padding 16/24/16/24px · instance of Validation · Light-1

### Page: Boeing New Business Generator

_2 top-level frame(s)_

- **Boeing New Business Generator / Desktop** · `FRAME` · 1440×8673 · vertical stack · 2 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Bubble wrap** · `FRAME` · 1440×8613 · vertical stack, padding 80/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 1200×8533 · vertical stack, padding 80/112/80/112px · instance of Bubble
- **Boeing New Business Generator / Mobile** · `FRAME` · 375×7964 · vertical stack · 2 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Bubble wrap** · `FRAME` · 375×7904 · vertical stack, padding 40/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 343×7864 · vertical stack, padding 16/24/16/24px · instance of Bubble

### Page: Archive

_8 top-level frame(s)_

- **Aquent / Desktop (before site sync 2026-12-06)** · `FRAME` · 1440×12692 · vertical stack · 8 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Overview · White** · `INSTANCE` · 1440×1764 · vertical stack, padding 80/112/80/112px · instance of Overview · White
  - **Thinking · Light-1** · `INSTANCE` · 1440×764 · vertical stack, padding 80/112/80/112px · instance of Thinking · Light-1
  - **Section · Dark-3** · `INSTANCE` · 1440×540 · vertical stack, padding 80/112/80/112px · instance of Section · Dark-3
  - **Section · White** · `INSTANCE` · 1440×1334 · vertical stack, padding 80/112/80/112px · instance of Section · White
  - **Section · Dark-3** · `INSTANCE` · 1440×574 · vertical stack, padding 80/112/80/112px · instance of Section · Dark-3
  - **Solutions · White** · `INSTANCE` · 1440×7159 · vertical stack, padding 80/112/80/112px · instance of Solutions · White
  - **Validation · Light-1** · `INSTANCE` · 1440×498 · vertical stack, padding 80/112/80/112px · instance of Validation · Light-1
- **Aquent / Mobile (before site sync 2026-12-06)** · `FRAME` · 375×10965 · vertical stack · 8 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Overview · White** · `INSTANCE` · 375×1790 · vertical stack, padding 16/24/16/24px · instance of Overview · White
  - **Thinking · Light-1** · `INSTANCE` · 375×876 · vertical stack, padding 16/24/16/24px · instance of Thinking · Light-1
  - **Section · Dark-3** · `INSTANCE` · 375×610 · vertical stack, padding 16/24/16/24px · instance of Section · Dark-3
  - **Section · White** · `INSTANCE` · 375×1520 · vertical stack, padding 16/24/16/24px · instance of Section · White
  - **Section · Dark-3** · `INSTANCE` · 375×476 · vertical stack, padding 16/24/16/24px · instance of Section · Dark-3
  - **Solutions · White** · `INSTANCE` · 375×4968 · vertical stack, padding 16/24/16/24px · instance of Solutions · White
  - **Validation · Light-1** · `INSTANCE` · 375×664 · vertical stack, padding 16/24/16/24px · instance of Validation · Light-1
- **Aprimo DAM / Desktop (before site sync 2026-12-06)** · `FRAME` · 1440×23559 · vertical stack · 21 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Overview wrap** · `FRAME` · 1440×2226 · vertical stack, padding 80/0/0/0px · 1 children
    - **Overview** · `INSTANCE` · 1200×2146 · vertical stack, padding 80/112/80/112px · instance of Overview
  - **Thinking wrap** · `FRAME` · 1440×693 · vertical stack, padding 80/0/0/0px · 1 children
    - **Thinking · Dark-2** · `INSTANCE` · 1440×613 · vertical stack, padding 80/112/80/112px · instance of Thinking · Dark-2
  - **Section · Light-3** · `INSTANCE` · 1440×748 · vertical stack, padding 80/112/80/112px · instance of Section · Light-3
  - **Section · Light-2** · `INSTANCE` · 1440×528 · vertical stack, padding 80/112/80/112px · instance of Section · Light-2
  - **Section · Light-1** · `INSTANCE` · 1440×764 · vertical stack, padding 80/112/80/112px · instance of Section · Light-1
  - **Section · Light-3** · `INSTANCE` · 1440×614 · vertical stack, padding 80/112/80/112px · instance of Section · Light-3
  - **Section · Light-1** · `INSTANCE` · 1440×404 · vertical stack, padding 80/112/80/112px · instance of Section · Light-1
  - **Section · White** · `INSTANCE` · 1440×1457 · vertical stack, padding 80/112/80/112px · instance of Section · White
  - **Section · Light-1** · `INSTANCE` · 1440×424 · vertical stack, padding 80/112/80/112px · instance of Section · Light-1
  - **Section · Light-2** · `INSTANCE` · 1440×1102 · vertical stack, padding 80/112/80/112px · instance of Section · Light-2
  - **Section · Light-4** · `INSTANCE` · 1440×404 · vertical stack, padding 80/112/80/112px · instance of Section · Light-4
  - **Section · Dark-2** · `INSTANCE` · 1440×829 · vertical stack, padding 80/112/80/112px · instance of Section · Dark-2
  - **Section · Light-3** · `INSTANCE` · 1440×582 · vertical stack, padding 80/112/80/112px · instance of Section · Light-3
  - **Solutioning wrap** · `FRAME` · 1440×1583 · vertical stack, padding 80/0/0/0px · 1 children
    - **Solutioning** · `INSTANCE` · 1200×1503 · vertical stack, padding 80/112/80/112px · instance of Solutioning
  - **Bubble wrap** · `FRAME` · 1440×1487 · vertical stack, padding 80/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 1200×1407 · vertical stack, padding 80/112/80/112px · instance of Bubble
  - **Prioritization wrap** · `FRAME` · 1440×1134 · vertical stack, padding 80/0/0/0px · 1 children
    - **Prioritization · White** · `INSTANCE` · 1440×1054 · vertical stack, padding 80/112/80/112px · instance of Prioritization · White
  - **Validation · Light-1** · `INSTANCE` · 1440×476 · vertical stack, padding 80/112/80/112px · instance of Validation · Light-1
  - **Impact · Light-2** · `INSTANCE` · 1440×614 · vertical stack, padding 80/112/80/112px · instance of Impact · Light-2
  - **Section · Light-1** · `INSTANCE` · 1440×402 · vertical stack, padding 80/112/80/112px · instance of Section · Light-1
  - **Bonus: Managing Complexity · White** · `INSTANCE` · 1440×7028 · vertical stack, padding 80/112/80/112px · instance of Bonus: Managing Complexity · White
- **Aprimo DAM / Mobile (before site sync 2026-12-06)** · `FRAME` · 375×17320 · vertical stack · 21 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Overview wrap** · `FRAME` · 375×1823 · vertical stack, padding 40/0/0/0px · 1 children
    - **Overview** · `INSTANCE` · 343×1783 · vertical stack, padding 16/24/16/24px · instance of Overview
  - **Thinking wrap** · `FRAME` · 375×642 · vertical stack, padding 40/0/0/0px · 1 children
    - **Thinking · Dark-2** · `INSTANCE` · 375×602 · vertical stack, padding 16/24/16/24px · instance of Thinking · Dark-2
  - **Section · Light-3** · `INSTANCE` · 375×946 · vertical stack, padding 16/24/16/24px · instance of Section · Light-3
  - **Section · Light-2** · `INSTANCE` · 375×502 · vertical stack, padding 16/24/16/24px · instance of Section · Light-2
  - **Section · Light-1** · `INSTANCE` · 375×876 · vertical stack, padding 16/24/16/24px · instance of Section · Light-1
  - **Section · Light-3** · `INSTANCE` · 375×597 · vertical stack, padding 16/24/16/24px · instance of Section · Light-3
  - **Section · Light-1** · `INSTANCE` · 375×339 · vertical stack, padding 16/24/16/24px · instance of Section · Light-1
  - **Section · White** · `INSTANCE` · 375×1142 · vertical stack, padding 16/24/16/24px · instance of Section · White
  - **Section · Light-1** · `INSTANCE` · 375×420 · vertical stack, padding 16/24/16/24px · instance of Section · Light-1
  - **Section · Light-2** · `INSTANCE` · 375×791 · vertical stack, padding 16/24/16/24px · instance of Section · Light-2
  - **Section · Light-4** · `INSTANCE` · 375×258 · vertical stack, padding 16/24/16/24px · instance of Section · Light-4
  - **Section · Dark-2** · `INSTANCE` · 375×438 · vertical stack, padding 16/24/16/24px · instance of Section · Dark-2
  - **Section · Light-3** · `INSTANCE` · 375×460 · vertical stack, padding 16/24/16/24px · instance of Section · Light-3
  - **Solutioning wrap** · `FRAME` · 375×1137 · vertical stack, padding 40/0/0/0px · 1 children
    - **Solutioning** · `INSTANCE` · 343×1097 · vertical stack, padding 16/24/16/24px · instance of Solutioning
  - **Bubble wrap** · `FRAME` · 375×1020 · vertical stack, padding 40/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 343×980 · vertical stack, padding 16/24/16/24px · instance of Bubble
  - **Prioritization wrap** · `FRAME` · 375×687 · vertical stack, padding 40/0/0/0px · 1 children
    - **Prioritization · White** · `INSTANCE` · 375×647 · vertical stack, padding 16/24/16/24px · instance of Prioritization · White
  - **Validation · Light-1** · `INSTANCE` · 375×354 · vertical stack, padding 16/24/16/24px · instance of Validation · Light-1
  - **Impact · Light-2** · `INSTANCE` · 375×636 · vertical stack, padding 16/24/16/24px · instance of Impact · Light-2
  - **Section · Light-1** · `INSTANCE` · 375×344 · vertical stack, padding 16/24/16/24px · instance of Section · Light-1
  - **Bonus: Managing Complexity · White** · `INSTANCE` · 375×3849 · vertical stack, padding 16/24/16/24px · instance of Bonus: Managing Complexity · White
- **Client Proofing Gallery / Desktop (before site sync 2026-12-06)** · `FRAME` · 1440×16243 · vertical stack · 2 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Bubble wrap** · `FRAME` · 1440×16183 · vertical stack, padding 80/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 1200×16103 · vertical stack, padding 80/112/80/112px · instance of Bubble
- **Client Proofing Gallery / Mobile (before site sync 2026-12-06)** · `FRAME` · 375×16164 · vertical stack · 2 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Bubble wrap** · `FRAME` · 375×16104 · vertical stack, padding 40/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 343×16064 · vertical stack, padding 16/24/16/24px · instance of Bubble
- **Boeing New Business Generator / Desktop (before site sync 2026-12-06)** · `FRAME` · 1440×9092 · vertical stack · 2 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Bubble wrap** · `FRAME` · 1440×9032 · vertical stack, padding 80/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 1200×8952 · vertical stack, padding 80/112/80/112px · instance of Bubble
- **Boeing New Business Generator / Mobile (before site sync 2026-12-06)** · `FRAME` · 375×6620 · vertical stack · 2 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Bubble wrap** · `FRAME` · 375×6560 · vertical stack, padding 40/0/0/0px · 1 children
    - **Bubble** · `INSTANCE` · 343×6520 · vertical stack, padding 16/24/16/24px · instance of Bubble

### Page: Aprimo Asset Object

_2 top-level frame(s)_

- **Aprimo Asset Object / Desktop** · `FRAME` · 1440×10817 · vertical stack · 8 children
  - **Nav** · `INSTANCE` · 1440×60 · horizontal row · instance of Nav
  - **Overview wrap** · `FRAME` · 1440×1433 · vertical stack, padding 80/0/0/0px · 1 children
    - **Overview** · `INSTANCE` · 1200×1353 · vertical stack, padding 80/112/80/112px · instance of Overview
  - **Context wrap** · `FRAME` · 1440×612 · vertical stack, padding 80/0/0/0px · 1 children
    - **Context · Dark-2** · `INSTANCE` · 1440×532 · vertical stack, padding 80/112/80/112px · instance of Context · Dark-2
  - **Section · White** · `INSTANCE` · 1440×1106 · vertical stack, padding 80/112/80/112px · instance of Section · White
  - **Thinking · Light-1** · `INSTANCE` · 1440×1403 · vertical stack, padding 80/112/80/112px · instance of Thinking · Light-1
  - **Section · White** · `INSTANCE` · 1440×914 · vertical stack, padding 80/112/80/112px · instance of Section · White
  - **Solutioning · Light-2** · `INSTANCE` · 1440×2900 · vertical stack, padding 80/112/80/112px · instance of Solutioning · Light-2
  - **Process · White** · `INSTANCE` · 1440×2390 · vertical stack, padding 80/112/80/112px · instance of Process · White
- **Aprimo Asset Object / Mobile** · `FRAME` · 375×10023 · vertical stack · 8 children
  - **Nav** · `INSTANCE` · 375×60 · horizontal row, padding 0/24/0/24px · instance of Nav
  - **Overview wrap** · `FRAME` · 375×1125 · vertical stack, padding 40/0/0/0px · 1 children
    - **Overview** · `INSTANCE` · 343×1085 · vertical stack, padding 16/24/16/24px · instance of Overview
  - **Context wrap** · `FRAME` · 375×490 · vertical stack, padding 40/0/0/0px · 1 children
    - **Context · Dark-2** · `INSTANCE` · 375×450 · vertical stack, padding 16/24/16/24px · instance of Context · Dark-2
  - **Section · White** · `INSTANCE` · 375×787 · vertical stack, padding 16/24/16/24px · instance of Section · White
  - **Thinking · Light-1** · `INSTANCE` · 375×1192 · vertical stack, padding 16/24/16/24px · instance of Thinking · Light-1
  - **Section · White** · `INSTANCE` · 375×892 · vertical stack, padding 16/24/16/24px · instance of Section · White
  - **Solutioning · Light-2** · `INSTANCE` · 375×4224 · vertical stack, padding 16/24/16/24px · instance of Solutioning · Light-2
  - **Process · White** · `INSTANCE` · 375×1253 · vertical stack, padding 16/24/16/24px · instance of Process · White

## 3. Color

### Palette

| Token | Hex | Usage count |
|---|---|---|
| background | `#ffffff` | 865 |
| accent | `#4d85ff` | 741 |
| text-primary | `#000000` | 534 |
| surface | `#dddddd` | 122 |
| accent-alt | `#f1f5e9` | 58 |
| accent-3 | `#caece6` | 23 |
| accent-4 | `#74b4d0` | 23 |
| text-primary-alt | `#222222` | 14 |
| text-primary-3 | `#0d0d0d` | 12 |
| accent-5 | `#9dd9de` | 10 |
| accent-6 | `#003d75` | 10 |
| text-secondary | `#595959` | 10 |
| accent-7 | `#f2903a` | 5 |
| text-primary-4 | `#333333` | 4 |
| accent-8 | `#dbd44d` | 4 |
| accent-9 | `#d64db6` | 4 |
| accent-10 | `#bd80ff` | 4 |
| background-alt | `#fafafa` | 3 |
| surface-alt | `#f5f5f5` | 3 |
| border | `#999999` | 3 |
| accent-11 | `#8ae05e` | 3 |
| accent-12 | `#0e60a3` | 3 |
| surface-3 | `#f2f2f2` | 2 |
| surface-4 | `#f0f0f0` | 2 |
| border-alt | `#b0b0b0` | 2 |
| text-secondary-alt | `#555555` | 2 |
| text-primary-5 | `#232323` | 2 |
| text-primary-6 | `#202020` | 2 |
| accent-13 | `#21361e` | 2 |
| accent-14 | `#4fc5f4` | 2 |
| accent-15 | `#3c9dbb` | 2 |
| accent-16 | `#335d7c` | 2 |
| accent-17 | `#2a4f90` | 2 |
| accent-18 | `#184563` | 2 |
| accent-19 | `#1a369d` | 2 |
| accent-20 | `#e29b32` | 2 |
| accent-21 | `#e18839` | 2 |
| text-primary-7 | `#141416` | 1 |
| accent-22 | `#3d5f73` | 1 |

## 4. Variables

Real Figma variable collections — the authoritative tokens (names, modes, values). These come straight from the file, unlike the sampled palette above. `figma-cli import` can recreate them as variables.

### Collection: portfolio-primitives  ·  164 variables  ·  modes: Value

| Variable | Type | Value |
|---|---|---|
| color/sage/50 | COLOR | `#f1f5e9` |
| color/teal/100 | COLOR | `#caece6` |
| color/teal/200 | COLOR | `#9dd9de` |
| color/blue/300 | COLOR | `#74b4d0` |
| color/blue/600 | COLOR | `#0e60a3` |
| color/blue/800 | COLOR | `#003d75` |
| color/neutral/0 | COLOR | `#ffffff` |
| color/neutral/50 | COLOR | `#f2f2f2` |
| color/neutral/300 | COLOR | `#b0b0b0` |
| color/neutral/800 | COLOR | `#333333` |
| color/neutral/850 | COLOR | `#232323` |
| color/neutral/870 | COLOR | `#222222` |
| color/neutral/880 | COLOR | `#202020` |
| color/neutral/1000 | COLOR | `#000000` |
| color/orange/400 | COLOR | `#e18839` |
| color/orange/500 | COLOR | `#f2903a` |
| color/amber/500 | COLOR | `#e29b32` |
| color/yellow/400 | COLOR | `#dbd44d` |
| color/green/400 | COLOR | `#8ae05e` |
| color/green/900 | COLOR | `#21361e` |
| color/sky/400 | COLOR | `#4fc5f4` |
| color/cyan/600 | COLOR | `#3c9dbb` |
| color/magenta/500 | COLOR | `#d64db6` |
| color/violet/400 | COLOR | `#bd80ff` |
| color/navy/600 | COLOR | `#335d7c` |
| color/navy/700 | COLOR | `#2a4f90` |
| color/cobalt/700 | COLOR | `#1a369d` |
| color/azure/500 | COLOR | `#4d85ff` |
| color/alpha/white-62 | COLOR | `#ffffff9e` |
| color/alpha/white-65 | COLOR | `#ffffffa6` |
| color/alpha/white-6 | COLOR | `#ffffff10` |
| color/alpha/black-65 | COLOR | `#000000a6` |
| color/alpha/black-62 | COLOR | `#0000009e` |
| color/alpha/black-30 | COLOR | `#0000004d` |
| color/alpha/black-20 | COLOR | `#00000033` |
| color/alpha/black-9 | COLOR | `#00000017` |
| color/alpha/grey-34 | COLOR | `#59595957` |
| color/alpha/grey-91 | COLOR | `#595959e8` |
| space/0 | FLOAT | 0 |
| space/4 | FLOAT | 4 |
| space/8 | FLOAT | 8 |
| space/16 | FLOAT | 16 |
| space/24 | FLOAT | 24 |
| space/32 | FLOAT | 32 |
| space/40 | FLOAT | 40 |
| space/48 | FLOAT | 48 |
| space/64 | FLOAT | 64 |
| space/80 | FLOAT | 80 |
| space/112 | FLOAT | 112 |
| space/128 | FLOAT | 128 |
| radius/4 | FLOAT | 4 |
| radius/8 | FLOAT | 8 |
| radius/24 | FLOAT | 24 |
| stroke/1 | FLOAT | 1 |
| stroke/2 | FLOAT | 2 |
| stroke/8 | FLOAT | 8 |
| size/42 | FLOAT | 42 |
| size/60 | FLOAT | 60 |
| font-size/12 | FLOAT | 12 |
| font-size/15 | FLOAT | 15 |
| font-size/16 | FLOAT | 16 |
| font-size/24 | FLOAT | 24 |
| font-size/33 | FLOAT | 33.1776008605957 |
| font-size/40 | FLOAT | 39.8130989074707 |
| font-size/48 | FLOAT | 47.775699615478516 |
| font-size/57 | FLOAT | 57.33089828491211 |
| font-size/69 | FLOAT | 68.7970962524414 |
| line-height/12 | FLOAT | 12 |
| line-height/20 | FLOAT | 20 |
| line-height/24 | FLOAT | 24 |
| line-height/40 | FLOAT | 39.8130989074707 |
| line-height/48 | FLOAT | 47.775699615478516 |
| line-height/57 | FLOAT | 57.33089828491211 |
| line-height/69 | FLOAT | 68.7970962524414 |
| line-height/83 | FLOAT | 82.55650329589844 |
| tracking/0 | FLOAT | 0 |
| tracking/0-15 | FLOAT | 0.15000000596046448 |
| tracking/-0-26 | FLOAT | -0.26249998807907104 |
| tracking/-0-96 | FLOAT | -0.9555000066757202 |
| tracking/-1-15 | FLOAT | -1.1466000080108643 |
| tracking/-1-38 | FLOAT | -1.3759000301361084 |
| font-weight/400 | FLOAT | 400 |
| font-weight/600 | FLOAT | 600 |
| font-weight/700 | FLOAT | 700 |
| blur/24 | FLOAT | 24 |
| font-family/arimo | STRING | "Arimo" |
| font-family/source-sans | STRING | "Source Sans 3" |
| font-style/regular | STRING | "Regular" |
| font-style/semibold | STRING | "SemiBold" |
| font-style/bold | STRING | "Bold" |
| color/neutral/950 | COLOR | `#0d0d0d` |
| color/neutral/100 | COLOR | `#f0f0f0` |
| color/alpha/black-6 | COLOR | `#00000010` |
| space/44 | FLOAT | 44 |
| size/2 | FLOAT | 2 |
| size/22 | FLOAT | 22 |
| size/80 | FLOAT | 80 |
| opacity/40 | FLOAT | 40 |
| opacity/60 | FLOAT | 60 |
| opacity/65 | FLOAT | 65 |
| space/6 | FLOAT | 6 |
| space/10 | FLOAT | 10 |
| size/36 | FLOAT | 36 |
| line-height/36 | FLOAT | 36 |
| size/254 | FLOAT | 254 |
| color/neutral/20 | COLOR | `#fafafa` |
| color/neutral/40 | COLOR | `#f5f5f5` |
| color/neutral/200 | COLOR | `#dddddd` |
| color/neutral/400 | COLOR | `#999999` |
| color/neutral/600 | COLOR | `#555555` |
| font-size/11 | FLOAT | 11 |
| font-size/13 | FLOAT | 13.33329963684082 |
| font-size/14 | FLOAT | 14 |
| line-height/15 | FLOAT | 15.399999618530273 |
| line-height/16 | FLOAT | 16 |
| tracking/0-66 | FLOAT | 0.6600000262260437 |
| space/12 | FLOAT | 12 |
| size/6 | FLOAT | 6 |
| size/20 | FLOAT | 20 |
| size/32 | FLOAT | 32 |
| font-family/dm-sans | STRING | "DM Sans" |
| font-style/medium | STRING | "Medium" |
| color/navy/900 | COLOR | `#184563` |
| size/729 | FLOAT | 729 |
| size/589 | FLOAT | 589 |
| radius/16 | FLOAT | 16 |
| radius/9999 | FLOAT | 9999 |
| elevation/1 | FLOAT | 1 |
| elevation/2 | FLOAT | 3 |
| elevation/3 | FLOAT | 6 |
| elevation/4 | FLOAT | 8 |
| elevation/5 | FLOAT | 12 |
| blur/2 | FLOAT | 2 |
| blur/6 | FLOAT | 6 |
| blur/12 | FLOAT | 12 |
| blur/16 | FLOAT | 16 |
| font-size/23 | FLOAT | 23.040000915527344 |
| font-size/28 | FLOAT | 27.648000717163086 |
| line-height/28 | FLOAT | 27.648000717163086 |
| line-height/33 | FLOAT | 33.1776008605957 |
| space/2 | FLOAT | 2 |
| color/navy/550 | COLOR | `#3d5f73` |
| color/neutral/930 | COLOR | `#141416` |
| line-height/21 | FLOAT | 20.799999237060547 |
| tracking/0-24 | FLOAT | 0.23999999463558197 |
| radius/0 | FLOAT | 0 |
| tracking/-0-80 | FLOAT | -0.7962999939918518 |
| tracking/-0-66 | FLOAT | -0.6636000275611877 |
| size/18 | FLOAT | 18 |
| font-size/13-0 | FLOAT | 13 |
| line-height/17 | FLOAT | 16.899999618530273 |
| line-height/14 | FLOAT | 14.300000190734863 |
| color/alpha/black-2 | COLOR | `#00000005` |
| color/alpha/black-13 | COLOR | `#00000020` |
| color/green/checkmark | COLOR | `#4fc100` |
| color/green/forest | COLOR | `#228b22` |
| color/pink/pale-violet-red | COLOR | `#db7093` |
| color/neutral/530 | COLOR | `#777777` |
| color/neutral/015 | COLOR | `#f9fbfd` |
| border-width/3 | FLOAT | 3 |
| space/56 | FLOAT | 56 |
| font-size/20 | FLOAT | 20 |
| font-size/18 | FLOAT | 18 |
| color/alpha/black-19 | COLOR | `#00000030` |

### Collection: portfolio-tokens  ·  250 variables  ·  modes: Default

| Variable | Type | Default |
|---|---|---|
| color/surface/page | COLOR | → var:color/sage/50 |
| color/surface/band-1 | COLOR | → var:color/sage/50 |
| color/surface/band-2 | COLOR | → var:color/teal/100 |
| color/surface/band-3 | COLOR | → var:color/teal/200 |
| color/surface/band-4 | COLOR | → var:color/blue/300 |
| color/surface/raised | COLOR | → var:color/neutral/0 |
| color/surface/inverse-1 | COLOR | → var:color/blue/600 |
| color/surface/inverse-2 | COLOR | → var:color/blue/800 |
| color/surface/inverse-3 | COLOR | → var:color/neutral/870 |
| color/surface/card-hover | COLOR | → var:color/neutral/50 |
| color/surface/nav | COLOR | → var:color/neutral/0 |
| color/surface/preview | COLOR | → var:color/neutral/0 |
| color/text/default | COLOR | → var:color/neutral/1000 |
| color/text/on-inverse | COLOR | → var:color/neutral/0 |
| color/text/on-inverse-muted | COLOR | → var:color/alpha/white-62 |
| color/text/on-inverse-3 | COLOR | → var:color/neutral/300 |
| color/text/hover | COLOR | → var:color/neutral/800 |
| color/text/caption | COLOR | → var:color/alpha/black-62 |
| color/text/button | COLOR | → var:color/alpha/grey-91 |
| color/heading/on-inverse-2 | COLOR | → var:color/blue/300 |
| color/heading/on-inverse-3 | COLOR | → var:color/orange/400 |
| color/heading/h3-on-inverse-3 | COLOR | → var:color/cyan/600 |
| color/card/proofing/bg | COLOR | → var:color/neutral/850 |
| color/card/aprimo/bg | COLOR | → var:color/navy/600 |
| color/card/aquent/bg | COLOR | → var:color/amber/500 |
| color/card/boeing/bg | COLOR | → var:color/cobalt/700 |
| color/card/john-deere/bg | COLOR | → var:color/green/900 |
| color/card/dell/bg | COLOR | → var:color/neutral/880 |
| color/card/pixelmania/bg | COLOR | → var:color/navy/700 |
| color/card/on-dark/title | COLOR | → var:color/neutral/0 |
| color/card/on-dark/body | COLOR | → var:color/alpha/white-62 |
| color/card/on-light/title | COLOR | → var:color/neutral/1000 |
| color/card/on-light/body | COLOR | → var:color/neutral/1000 |
| color/card/hover/title | COLOR | → var:color/neutral/800 |
| color/card/hover/body | COLOR | → var:color/neutral/800 |
| color/tag/ux | COLOR | → var:color/orange/500 |
| color/tag/ui | COLOR | → var:color/yellow/400 |
| color/tag/uxr | COLOR | → var:color/green/400 |
| color/tag/vis | COLOR | → var:color/sky/400 |
| color/tag/ai | COLOR | → var:color/magenta/500 |
| color/tag/dev | COLOR | → var:color/violet/400 |
| color/tag/redacted | COLOR | → var:color/neutral/1000 |
| color/tag/text | COLOR | → var:color/alpha/black-65 |
| color/tag/border | COLOR | → var:color/alpha/black-30 |
| color/tag/redacted-text | COLOR | → var:color/alpha/white-65 |
| color/tag/redacted-border | COLOR | → var:color/alpha/white-65 |
| color/border/card-rim | COLOR | → var:color/alpha/white-6 |
| color/border/nav | COLOR | → var:color/alpha/black-9 |
| color/border/button | COLOR | → var:color/alpha/grey-34 |
| color/border/button-hover | COLOR | → var:color/alpha/grey-91 |
| color/accent/nav | COLOR | → var:color/azure/500 |
| color/icon/default | COLOR | → var:color/neutral/1000 |
| color/effect/shadow | COLOR | → var:color/alpha/black-20 |
| space/inset/xs | FLOAT | → var:space/4 |
| space/inset/sm | FLOAT | → var:space/8 |
| space/inset/md | FLOAT | → var:space/16 |
| space/inset/lg | FLOAT | → var:space/24 |
| space/inset/xl | FLOAT | → var:space/40 |
| space/inset/2xl | FLOAT | → var:space/64 |
| space/gap/xs | FLOAT | → var:space/4 |
| space/gap/sm | FLOAT | → var:space/8 |
| space/gap/md | FLOAT | → var:space/16 |
| space/gap/lg | FLOAT | → var:space/24 |
| space/gap/xl | FLOAT | → var:space/40 |
| space/gap/2xl | FLOAT | → var:space/80 |
| space/section/x | FLOAT | → var:space/112 |
| space/section/y | FLOAT | → var:space/80 |
| space/hero/x | FLOAT | → var:space/128 |
| space/hero/top | FLOAT | → var:space/128 |
| space/hero/bottom | FLOAT | → var:space/64 |
| space/hero-card/x | FLOAT | → var:space/64 |
| space/hero-card/top | FLOAT | → var:space/64 |
| space/hero-card/bottom | FLOAT | → var:space/80 |
| space/nav/x | FLOAT | → var:space/32 |
| space/card/x | FLOAT | → var:space/24 |
| space/card/top | FLOAT | → var:space/24 |
| space/card/bottom | FLOAT | → var:space/24 |
| space/mobile/x | FLOAT | → var:space/16 |
| space/mobile/section-y | FLOAT | → var:space/40 |
| size/nav/height | FLOAT | → var:size/60 |
| size/icon/feature | FLOAT | → var:size/42 |
| typography/scale/h1/size | FLOAT | → var:font-size/69 |
| typography/scale/h1/line-height | FLOAT | → var:line-height/83 |
| typography/scale/h1/tracking | FLOAT | → var:tracking/-1-38 |
| typography/scale/h2/size | FLOAT | → var:font-size/57 |
| typography/scale/h2/line-height | FLOAT | → var:line-height/69 |
| typography/scale/h2/tracking | FLOAT | → var:tracking/-1-15 |
| typography/scale/h3/size | FLOAT | → var:font-size/48 |
| typography/scale/h3/line-height | FLOAT | → var:line-height/57 |
| typography/scale/h3/tracking | FLOAT | → var:tracking/-0-96 |
| typography/scale/h4/size | FLOAT | → var:font-size/40 |
| typography/scale/h4/line-height | FLOAT | → var:line-height/48 |
| typography/scale/h4/tracking | FLOAT | → var:tracking/0 |
| typography/scale/h5/size | FLOAT | → var:font-size/33 |
| typography/scale/h5/line-height | FLOAT | → var:line-height/40 |
| typography/scale/h5/tracking | FLOAT | → var:tracking/0 |
| typography/scale/body/size | FLOAT | → var:font-size/16 |
| typography/scale/body/line-height | FLOAT | → var:line-height/24 |
| typography/scale/body/tracking | FLOAT | → var:tracking/0 |
| typography/component/tag/size | FLOAT | → var:font-size/12 |
| typography/component/tag/line-height | FLOAT | → var:line-height/12 |
| typography/component/card/size | FLOAT | → var:font-size/16 |
| typography/component/card/company-tracking | FLOAT | → var:tracking/0-15 |
| typography/component/nav/wordmark-size | FLOAT | → var:font-size/24 |
| typography/component/nav/line-height | FLOAT | → var:line-height/20 |
| typography/component/nav/wordmark-tracking | FLOAT | → var:tracking/-0-26 |
| typography/component/nav/link-size | FLOAT | → var:font-size/16 |
| typography/weight/regular | FLOAT | → var:font-weight/400 |
| typography/weight/semibold | FLOAT | → var:font-weight/600 |
| typography/weight/bold | FLOAT | → var:font-weight/700 |
| typography/family/heading | STRING | → var:font-family/arimo |
| typography/family/body | STRING | → var:font-family/source-sans |
| typography/style/regular | STRING | → var:font-style/regular |
| typography/style/semibold | STRING | → var:font-style/semibold |
| typography/style/bold | STRING | → var:font-style/bold |
| color/icon/feature | COLOR | → var:color/blue/300 |
| color/icon/knockout | COLOR | → var:color/neutral/0 |
| color/surface/nav-mobile | COLOR | → var:color/neutral/950 |
| color/text/nav-mobile | COLOR | → var:color/neutral/100 |
| color/border/card-rim-hover | COLOR | → var:color/alpha/black-6 |
| space/hero/mobile | FLOAT | → var:space/16 |
| space/hero-card/top-mobile | FLOAT | → var:space/44 |
| space/hero-card/x-mobile | FLOAT | → var:space/32 |
| space/section/x-mobile | FLOAT | → var:space/24 |
| space/section/y-mobile | FLOAT | → var:space/16 |
| space/nav/x-mobile | FLOAT | → var:space/24 |
| size/icon/bar-height | FLOAT | → var:size/2 |
| size/icon/bar-width | FLOAT | → var:size/22 |
| size/logo/width | FLOAT | → var:size/80 |
| opacity/logo-muted | FLOAT | → var:opacity/40 |
| opacity/tag-hover | FLOAT | → var:opacity/60 |
| opacity/company | FLOAT | → var:opacity/65 |
| space/nav/gap | FLOAT | → var:space/32 |
| space/burger/gap | FLOAT | → var:space/6 |
| space/burger/y | FLOAT | → var:space/10 |
| space/burger/x | FLOAT | → var:space/8 |
| space/hero-card/bottom-mobile | FLOAT | → var:space/32 |
| space/stack/paragraph | FLOAT | → var:space/32 |
| size/card/tags-row | FLOAT | → var:size/36 |
| size/card/preview-height | FLOAT | → var:size/254 |
| typography/component/card/title-line-height | FLOAT | → var:line-height/24 |
| space/card/header-bottom | FLOAT | → var:space/24 |
| color/surface/subtle | COLOR | → var:color/neutral/20 |
| color/surface/table-header | COLOR | → var:color/neutral/40 |
| color/border/hairline | COLOR | → var:color/neutral/200 |
| color/text/table-label | COLOR | → var:color/neutral/400 |
| color/text/highlight | COLOR | → var:color/blue/600 |
| color/text/nav-muted | COLOR | → var:color/neutral/600 |
| color/icon/button | COLOR | → var:color/alpha/grey-91 |
| space/cell/x | FLOAT | → var:space/12 |
| space/stack/tight | FLOAT | → var:space/4 |
| size/dot | FLOAT | → var:size/6 |
| size/icon/chevron-w | FLOAT | → var:size/20 |
| size/icon/chevron-h | FLOAT | → var:size/32 |
| typography/scale/overline/size | FLOAT | → var:font-size/11 |
| typography/scale/overline/line-height | FLOAT | → var:line-height/15 |
| typography/scale/overline/tracking | FLOAT | → var:tracking/0-66 |
| typography/scale/body-small/size | FLOAT | → var:font-size/14 |
| typography/scale/body-small/line-height | FLOAT | → var:line-height/20 |
| typography/component/stat/size | FLOAT | → var:font-size/24 |
| typography/component/stat/line-height | FLOAT | → var:line-height/24 |
| typography/family/ui | STRING | → var:font-family/dm-sans |
| typography/style/medium | STRING | → var:font-style/medium |
| color/heading/section | COLOR | → var:color/navy/900 |
| size/hero/min-height | FLOAT | → var:size/729 |
| size/hero/min-height-mobile | FLOAT | → var:size/589 |
| radius/xs | FLOAT | → var:radius/4 |
| radius/sm | FLOAT | → var:radius/8 |
| radius/md | FLOAT | → var:radius/16 |
| radius/lg | FLOAT | → var:radius/24 |
| radius/full | FLOAT | → var:radius/9999 |
| border-width/sm | FLOAT | → var:stroke/1 |
| border-width/md | FLOAT | → var:stroke/2 |
| border-width/lg | FLOAT | → var:stroke/8 |
| elevation/level-1/y | FLOAT | → var:elevation/1 |
| elevation/level-1/blur | FLOAT | → var:blur/2 |
| elevation/level-2/y | FLOAT | → var:elevation/2 |
| elevation/level-2/blur | FLOAT | → var:blur/6 |
| elevation/level-3/y | FLOAT | → var:elevation/3 |
| elevation/level-3/blur | FLOAT | → var:blur/12 |
| elevation/level-4/y | FLOAT | → var:elevation/4 |
| elevation/level-4/blur | FLOAT | → var:blur/16 |
| elevation/level-5/y | FLOAT | → var:elevation/5 |
| elevation/level-5/blur | FLOAT | → var:blur/24 |
| elevation/inset/blur | FLOAT | → var:blur/24 |
| typography/component/button/size | FLOAT | → var:font-size/15 |
| typography/component/button/line-height | FLOAT | → var:line-height/20 |
| typography/component/card/company-line-height | FLOAT | → var:line-height/16 |
| space/prose/paragraph | FLOAT | → var:space/16 |
| space/prose/label | FLOAT | → var:space/8 |
| space/prose/list-item | FLOAT | → var:space/8 |
| space/prose/block | FLOAT | → var:space/40 |
| space/prose/block-mobile | FLOAT | → var:space/24 |
| typography/scale-mobile/h1/size | FLOAT | → var:font-size/48 |
| typography/scale-mobile/h1/line-height | FLOAT | → var:line-height/57 |
| typography/scale-mobile/h1/tracking | FLOAT | → var:tracking/-0-96 |
| typography/scale-mobile/h2/size | FLOAT | → var:font-size/40 |
| typography/scale-mobile/h2/line-height | FLOAT | → var:line-height/48 |
| typography/scale-mobile/h2/tracking | FLOAT | → var:tracking/-0-80 |
| typography/scale-mobile/h3/size | FLOAT | → var:font-size/33 |
| typography/scale-mobile/h3/line-height | FLOAT | → var:line-height/40 |
| typography/scale-mobile/h3/tracking | FLOAT | → var:tracking/-0-66 |
| typography/scale-mobile/h4/size | FLOAT | → var:font-size/28 |
| typography/scale-mobile/h4/line-height | FLOAT | → var:line-height/33 |
| typography/scale-mobile/h4/tracking | FLOAT | → var:tracking/0 |
| typography/scale-mobile/h5/size | FLOAT | → var:font-size/23 |
| typography/scale-mobile/h5/line-height | FLOAT | → var:line-height/28 |
| typography/scale-mobile/h5/tracking | FLOAT | → var:tracking/0 |
| space/gap/2xs | FLOAT | → var:space/2 |
| color/text/feature-client | COLOR | → var:color/navy/550 |
| color/surface/card-colorcompare | COLOR | → var:color/neutral/930 |
| typography/component/feature/label-line-height | FLOAT | → var:line-height/21 |
| typography/component/feature/client-size | FLOAT | → var:font-size/12 |
| typography/component/feature/client-line-height | FLOAT | → var:line-height/16 |
| typography/component/feature/client-tracking | FLOAT | → var:tracking/0-24 |
| typography/scale/h6/size | FLOAT | → var:font-size/28 |
| typography/scale/h6/line-height | FLOAT | → var:line-height/33 |
| typography/scale/h6/tracking | FLOAT | → var:tracking/0 |
| space/gap/column | FLOAT | → var:space/32 |
| typography/scale/caption/size | FLOAT | → var:font-size/13 |
| typography/scale/caption/line-height | FLOAT | → var:line-height/16 |
| radius/none | FLOAT | → var:radius/0 |
| size/icon/feature-mobile | FLOAT | → var:size/18 |
| typography/component/feature/label-size-mobile | FLOAT | → var:font-size/13-0 |
| typography/component/feature/label-line-height-mobile | FLOAT | → var:line-height/17 |
| typography/component/feature/client-size-mobile | FLOAT | → var:font-size/11 |
| typography/component/feature/client-line-height-mobile | FLOAT | → var:line-height/14 |
| color/surface/list-card | COLOR | → var:color/alpha/black-2 |
| color/border/question-card | COLOR | → var:color/alpha/black-13 |
| color/icon/checkmark | COLOR | → var:color/green/checkmark |
| color/icon/positive | COLOR | → var:color/green/forest |
| color/icon/negative | COLOR | → var:color/pink/pale-violet-red |
| color/text/table-muted | COLOR | → var:color/neutral/530 |
| color/surface/table-highlight | COLOR | → var:color/neutral/015 |
| border-width/dashed-card | FLOAT | → var:border-width/3 |
| typography/component/question/title/size | FLOAT | → var:font-size/20 |
| typography/component/question/title/line-height | FLOAT | → var:line-height/20 |
| typography/component/graph/axis/size | FLOAT | → var:font-size/18 |
| typography/component/graph/point/size | FLOAT | → var:font-size/24 |
| typography/component/graph/point/line-height | FLOAT | → var:line-height/40 |
| typography/component/graph/point-mobile/size | FLOAT | → var:font-size/16 |
| typography/component/graph/point-mobile/line-height | FLOAT | → var:line-height/28 |
| typography/component/comparison-table/head/size | FLOAT | → var:font-size/11 |
| typography/component/comparison-table/head/line-height | FLOAT | → var:line-height/36 |
| typography/component/comparison-table/cell/size | FLOAT | → var:font-size/14 |
| typography/component/comparison-table/cell/line-height | FLOAT | → var:line-height/21 |
| color/border/card-outline | COLOR | → var:color/alpha/black-19 |
| space/graph-axis-offset | FLOAT | → var:space/56 |
| space/link-icon-inset | FLOAT | → var:space/56 |
| typography/component/card/size-desktop | FLOAT | → var:font-size/20 |

## 5. Typography

### Fonts

- Arimo
- Source Sans 3
- DM Sans

### Scale

| Token | Family | Size | Weight | Line height |
|---|---|---|---|---|
| display | Arimo | 68.7970962524414px | 700 | 82.55650329589844px |
| display-2 | Arimo | 57.33089828491211px | 700 | 68.7970962524414px |
| display-3 | Arimo | 47.775699615478516px | 700 | 57.33089828491211px |
| display-4 | Arimo | 39.8130989074707px | 700 | 47.775699615478516px |
| h1 | Arimo | 33.1776008605957px | 700 | 39.8130989074707px |
| h2 | Source Sans 3 | 24px | 700 | 20px |
| h2-2 | Source Sans 3 | 24px | 700 | 24px |
| body-lg | Source Sans 3 | 16px | 400 | 24px |
| body-lg-2 | Source Sans 3 | 16px | 700 | 24px |
| body-lg-3 | Source Sans 3 | 16px | 700 | 20px |
| body-lg-4 | Arimo | 16px | 700 | 24px |
| body-lg-5 | Arimo | 16px | 400 | 16px |
| body-lg-6 | Source Sans 3 | 16px | 400 | 20.799999237060547px |
| body | Source Sans 3 | 15px | 600 | 20px |
| body-2 | Source Sans 3 | 14px | 400 | 20px |
| body-3 | DM Sans | 14px | 500 | 20px |
| caption | Source Sans 3 | 12px | 600 | 12px |
| caption-2 | Source Sans 3 | 12px | 400 | 16px |
| caption-3 | Source Sans 3 | 11px | 400 | 15.399999618530273px |
| caption-4 | Source Sans 3 | 11px | 700 | 15.399999618530273px |

## 6. Spacing & Layout

### Base Unit

2px

### Border Radius

| Token | Value |
|---|---|
| radius-sm | 4px |
| radius-md | 8px |
| radius-lg | 16px |
| radius-lg-2 | 24px |
| radius-full | 9999px |

## 7. Depth & Motion

### Elevation

- 0px 8px 16px 0px #000000 @ 20% (used 26×)
- 0px 3px 6px 0px #000000 @ 20% (used 2×)
- 0px 1px 2px 0px #000000 @ 20% (used 1×)
- 0px 6px 12px 0px #000000 @ 20% (used 1×)
- 0px 12px 24px 0px #000000 @ 20% (used 1×)
- inset 0px 0px 24px 0px #000000 @ 20% (used 1×)

## 8. Components

### Tag

Page: Components · 7 variants

Reuse: import existing — key `eb95d6db984dbbfc1e90a5c556ea5668046d0dfb` · node `2:267`

| Property | Values |
|---|---|
| Type | UX, UI, UXR, VIS, AI, Dev, Redacted |

Sample variant structure:

- **Type=UX** · `COMPONENT` · 33×22 · horizontal row, padding 4/8/4/8px · 1 children
  - **Label** · `TEXT` · 15×12 · “UX”

### Nav

Page: Components · 2 variants

Reuse: import existing — key `1db35bdb376c03511bcf97e93ddbe1aa4525938c` · node `2:396`

| Property | Values |
|---|---|
| Breakpoint | Desktop, Mobile |

Sample variant structure:

- **Breakpoint=Desktop** · `COMPONENT` · 1440×60 · horizontal row · 1 children
  - **Inner** · `FRAME` · 1200×60 · horizontal row, padding 0/24/0/24px · 2 children
    - **Wordmark** · `TEXT` · 201×20 · “Christopher Norton”
    - **Actions** · `FRAME` · 204×40 · horizontal row, gap 32px · 3 children
      - **Link Home** · `TEXT` · 42×20 · “Home”
      - **Link Projects** · `TEXT` · 58×20 · “Projects”
      - **LinkedIn** · `FRAME` · 40×40 · vertical stack

### Hero Card

Page: Components · 2 variants

Reuse: import existing — key `c6e02bc1732064b49d0814315397c0f66a6c4321` · node `2:398`

| Property | Values |
|---|---|
| Breakpoint | Desktop, Mobile |

Sample variant structure:

- **Breakpoint=Desktop** · `COMPONENT` · 600×442 · vertical stack, gap 16px, padding 64/64/80/64px · 3 children
  - **Heading** · `TEXT` · 472×58 · “Hello!”
  - **Copy** · `FRAME` · 472×224 · vertical stack, gap 32px · 2 children
    - **Bio** · `TEXT` · 472×168 · “I'm a Senior Product UX Designer who's spent 15+ years making complex enterprise”
    - **Tagline** · `TEXT` · 472×24 · “I love making things that people actually want to use.”
  - **Avatar** · `FRAME` · 197×183 · vertical stack

### Bubble

Page: Components · 2 variants

Reuse: import existing — key `711c20ace6c0244749e3cda9d9dd4a11e5bc7d67` · node `2:400`

| Property | Values |
|---|---|
| Breakpoint | Desktop, Mobile |

Sample variant structure:

- **Breakpoint=Desktop** · `COMPONENT` · 1200×260 · vertical stack, padding 80/112/80/112px · 1 children
  - **Content** · `SLOT` · 976×100 · vertical stack, gap 40px, padding 40px

### Section

Page: Components · 16 variants

Reuse: import existing — key `21112072e9fc292a556d2c72f6cb2d0cef30db68` · node `2:443`

| Property | Values |
|---|---|
| Background | Light-1, Light-2, Light-3, Light-4, White, Dark-1, Dark-2, Dark-3 |
| Breakpoint | Desktop, Mobile |

Sample variant structure:

- **Background=Light-1, Breakpoint=Desktop** · `COMPONENT` · 1440×260 · vertical stack, padding 80/112/80/112px · 1 children
  - **Content** · `SLOT` · 1216×100 · vertical stack, gap 40px, padding 40px

### Project Card

Page: Components · 19 variants

Reuse: import existing — key `a546190e3b807af43351f22142c1473cfa156b72` · node `2:579`

_no variant properties_

Sample variant structure:

- **Brand=Color Compare, Side=Front** · `COMPONENT` · 347×640 · vertical stack, gap 16px, padding 24px · 3 children
  - **Preview** · `FRAME` · 283×254 · vertical stack · 1 children
    - **App Icon** · `FRAME` · 152×152
  - **Header** · `FRAME` · 283×146 · vertical stack, padding 16/0/24/0px · 4 children
    - **Company** · `TEXT` · 283×16 · “InfinitySpiral”
    - **Title** · `TEXT` · 283×24 · “Color Compare”
    - **Subtitle** · `FRAME` · 283×30 · vertical stack, padding 2/0/8/0px · 1 children
      - **Subtitle** · `TEXT` · 283×20 · “Windows Software”
    - **Tags** · `FRAME` · 283×36 · horizontal row, gap 4px · 4 children
      - **Tag** · `INSTANCE` · 33×22 · horizontal row, padding 4/8/4/8px · instance of Tag
      - **Tag** · `INSTANCE` · 30×22 · horizontal row, padding 4/8/4/8px · instance of Tag
      - **Tag** · `INSTANCE` · 39×22 · horizontal row, padding 4/8/4/8px · instance of Tag
      - **Tag** · `INSTANCE` · 29×22 · horizontal row, padding 4/8/4/8px · instance of Tag
  - **Impact** · `TEXT` · 283×144 · “Impact: Built a live HSL color readout that floats on top of Capture One, so I c”

### Back Button

Page: Components · 2 variants

Reuse: import existing — key `0ee07872a2602588b505722604b20fbe929f141a` · node `2:793`

| Property | Values |
|---|---|
| State | Default, Hover |

Sample variant structure:

- **State=Default** · `COMPONENT` · 117×52 · horizontal row, gap 8px, padding 8/16/8/16px · 2 children
  - **Icon** · `INSTANCE` · 20×32 · instance of Icon
  - **Label** · `TEXT` · 53×20 · “Projects”

### Table Cell

Page: Components · 3 variants

Reuse: import existing — key `a3f991e673f693c8cfac05c8c6076da25c769485` · node `2:799`

| Property | Values |
|---|---|
| Type | Header, Header Highlight, Body |

Sample variant structure:

- **Type=Header** · `COMPONENT` · 234×32 · horizontal row, padding 8/12/8/12px · 1 children
  - **Label** · `TEXT` · 210×16 · “Adobe Lightroom”

### Section Nav Link

Page: Components · 4 variants

Reuse: import existing — key `75e9b3b7d34dbebe2d07eea1ac7331e8ce0a2fc1` · node `2:804`

| Property | Values |
|---|---|
| State | Active, Default |
| Label | Shown, Hidden |

Sample variant structure:

- **State=Active, Label=Shown** · `COMPONENT` · 232×36 · horizontal row, gap 8px, padding 8px · 2 children
  - **Dot Slot** · `FRAME` · 10×6 · horizontal row, padding 0/2/0/2px · 1 children
    - **Dot** · `FRAME` · 6×6 · vertical stack
  - **Label** · `TEXT` · 198×20 · “Overview”

### Section Nav

Page: Components · 2 variants

Reuse: import existing — key `da6d32a77727227c1bc4bfcc3cad8bf80c2b6747` · node `2:806`

| Property | Values |
|---|---|
| State | Expanded, Collapsed |

Sample variant structure:

- **State=Expanded** · `COMPONENT` · 249×198 · vertical stack, padding 8px · 1 children
  - **Links** · `SLOT` · 231×180 · vertical stack · 5 children
    - **Section Nav Link** · `INSTANCE` · 231×36 · horizontal row, gap 8px, padding 8px · instance of Section Nav Link · ×5

### Feature Item

Page: Components · 2 variants

Reuse: import existing — key `d20672b127756a7e79b6b28a7c52180c1b6b4620` · node `2:403`

| Property | Values |
|---|---|
| Breakpoint | Desktop, Mobile |

Sample variant structure:

- **Breakpoint=Desktop** · `COMPONENT` · 216×42 · horizontal row, gap 8px · 2 children
  - **Icon** · `INSTANCE` · 42×42 · instance of Icon
  - **Text** · `FRAME` · 166×39 · vertical stack, gap 2px · 2 children
    - **Label** · `TEXT` · 166×21 · “B2B”
    - **Client** · `TEXT` · 166×16 · “Client”

## 9. States

State tokens should be derived from the base palette above. Recommended mappings:

| State | Treatment |
|-------|-----------|
| Hover | Lighten/darken accent by 10% |
| Focus | 2px ring using accent color with 30% opacity |
| Disabled | 40% opacity, no pointer events |
| Error | Use danger color for border and text |

## 10. Rules

### Do

- Use the 2px base unit for all spacing decisions
- Use `#4d85ff` (accent) as the primary accent color
- Bind colors to the tokens below instead of hardcoding hex values

### Don't

- Introduce new colors without adding them to the palette
- Mix corner radii outside the radius scale

## 11. Extending this system

### How to reuse this DESIGN.md

Import into Figma with `figma-cli import <this file>` — colors, radii and typography become variables.

### When to add a new token vs reuse

Reuse the closest existing token; add a new one only when a new semantic role appears.

## 12. Machine-readable tokens

The block below is the canonical token map. It mirrors the tables above but is unambiguous and parseable.

```json design-tokens
{
  "$schema": "design-tokens.v1",
  "meta": {
    "source": "UX Portfolio",
    "generated": "2026-12-06"
  },
  "color": {
    "background": "#ffffff",
    "accent": "#4d85ff",
    "text-primary": "#000000",
    "surface": "#dddddd",
    "accent-alt": "#f1f5e9",
    "accent-3": "#caece6",
    "accent-4": "#74b4d0",
    "text-primary-alt": "#222222",
    "text-primary-3": "#0d0d0d",
    "accent-5": "#9dd9de",
    "accent-6": "#003d75",
    "text-secondary": "#595959",
    "accent-7": "#f2903a",
    "text-primary-4": "#333333",
    "accent-8": "#dbd44d",
    "accent-9": "#d64db6",
    "accent-10": "#bd80ff",
    "background-alt": "#fafafa",
    "surface-alt": "#f5f5f5",
    "border": "#999999",
    "accent-11": "#8ae05e",
    "accent-12": "#0e60a3",
    "surface-3": "#f2f2f2",
    "surface-4": "#f0f0f0",
    "border-alt": "#b0b0b0",
    "text-secondary-alt": "#555555",
    "text-primary-5": "#232323",
    "text-primary-6": "#202020",
    "accent-13": "#21361e",
    "accent-14": "#4fc5f4",
    "accent-15": "#3c9dbb",
    "accent-16": "#335d7c",
    "accent-17": "#2a4f90",
    "accent-18": "#184563",
    "accent-19": "#1a369d",
    "accent-20": "#e29b32",
    "accent-21": "#e18839",
    "text-primary-7": "#141416",
    "accent-22": "#3d5f73"
  },
  "typography": {
    "display": {
      "fontFamily": "Arimo",
      "fontSize": 68.7970962524414,
      "fontWeight": 700,
      "lineHeight": 82.55650329589844,
      "letterSpacing": -1.3759000301361084
    },
    "display-2": {
      "fontFamily": "Arimo",
      "fontSize": 57.33089828491211,
      "fontWeight": 700,
      "lineHeight": 68.7970962524414,
      "letterSpacing": -1.1466000080108643
    },
    "display-3": {
      "fontFamily": "Arimo",
      "fontSize": 47.775699615478516,
      "fontWeight": 700,
      "lineHeight": 57.33089828491211,
      "letterSpacing": -0.9555000066757202
    },
    "display-4": {
      "fontFamily": "Arimo",
      "fontSize": 39.8130989074707,
      "fontWeight": 700,
      "lineHeight": 47.775699615478516
    },
    "h1": {
      "fontFamily": "Arimo",
      "fontSize": 33.1776008605957,
      "fontWeight": 700,
      "lineHeight": 39.8130989074707
    },
    "h2": {
      "fontFamily": "Source Sans 3",
      "fontSize": 24,
      "fontWeight": 700,
      "lineHeight": 20,
      "letterSpacing": -0.26249998807907104
    },
    "h2-2": {
      "fontFamily": "Source Sans 3",
      "fontSize": 24,
      "fontWeight": 700,
      "lineHeight": 24
    },
    "body-lg": {
      "fontFamily": "Source Sans 3",
      "fontSize": 16,
      "fontWeight": 400,
      "lineHeight": 24
    },
    "body-lg-2": {
      "fontFamily": "Source Sans 3",
      "fontSize": 16,
      "fontWeight": 700,
      "lineHeight": 24
    },
    "body-lg-3": {
      "fontFamily": "Source Sans 3",
      "fontSize": 16,
      "fontWeight": 700,
      "lineHeight": 20
    },
    "body-lg-4": {
      "fontFamily": "Arimo",
      "fontSize": 16,
      "fontWeight": 700,
      "lineHeight": 24
    },
    "body-lg-5": {
      "fontFamily": "Arimo",
      "fontSize": 16,
      "fontWeight": 400,
      "lineHeight": 16,
      "letterSpacing": 0.15000000596046448
    },
    "body-lg-6": {
      "fontFamily": "Source Sans 3",
      "fontSize": 16,
      "fontWeight": 400,
      "lineHeight": 20.799999237060547
    },
    "body": {
      "fontFamily": "Source Sans 3",
      "fontSize": 15,
      "fontWeight": 600,
      "lineHeight": 20
    },
    "body-2": {
      "fontFamily": "Source Sans 3",
      "fontSize": 14,
      "fontWeight": 400,
      "lineHeight": 20
    },
    "body-3": {
      "fontFamily": "DM Sans",
      "fontSize": 14,
      "fontWeight": 500,
      "lineHeight": 20
    },
    "caption": {
      "fontFamily": "Source Sans 3",
      "fontSize": 12,
      "fontWeight": 600,
      "lineHeight": 12
    },
    "caption-2": {
      "fontFamily": "Source Sans 3",
      "fontSize": 12,
      "fontWeight": 400,
      "lineHeight": 16,
      "letterSpacing": 0.23999999463558197
    },
    "caption-3": {
      "fontFamily": "Source Sans 3",
      "fontSize": 11,
      "fontWeight": 400,
      "lineHeight": 15.399999618530273,
      "letterSpacing": 0.6600000262260437
    },
    "caption-4": {
      "fontFamily": "Source Sans 3",
      "fontSize": 11,
      "fontWeight": 700,
      "lineHeight": 15.399999618530273,
      "letterSpacing": 0.6600000262260437
    }
  },
  "spacing": {
    "base-unit": 2
  },
  "radius": {
    "radius-sm": "4px",
    "radius-md": "8px",
    "radius-lg": "16px",
    "radius-lg-2": "24px",
    "radius-full": "9999px"
  },
  "shadow": {
    "shadow-1": "0px 8px 16px 0px #00000033",
    "shadow-2": "0px 3px 6px 0px #00000033",
    "shadow-3": "0px 1px 2px 0px #00000033",
    "shadow-4": "0px 6px 12px 0px #00000033",
    "shadow-5": "0px 12px 24px 0px #00000033",
    "shadow-6": "inset 0px 0px 24px 0px #00000033"
  },
  "fonts": [
    "Arimo",
    "Source Sans 3",
    "DM Sans"
  ],
  "variables": {
    "portfolio-primitives": {
      "modes": [
        "Value"
      ],
      "variables": {
        "color/sage/50": {
          "type": "COLOR",
          "values": {
            "Value": "#f1f5e9"
          }
        },
        "color/teal/100": {
          "type": "COLOR",
          "values": {
            "Value": "#caece6"
          }
        },
        "color/teal/200": {
          "type": "COLOR",
          "values": {
            "Value": "#9dd9de"
          }
        },
        "color/blue/300": {
          "type": "COLOR",
          "values": {
            "Value": "#74b4d0"
          }
        },
        "color/blue/600": {
          "type": "COLOR",
          "values": {
            "Value": "#0e60a3"
          }
        },
        "color/blue/800": {
          "type": "COLOR",
          "values": {
            "Value": "#003d75"
          }
        },
        "color/neutral/0": {
          "type": "COLOR",
          "values": {
            "Value": "#ffffff"
          }
        },
        "color/neutral/50": {
          "type": "COLOR",
          "values": {
            "Value": "#f2f2f2"
          }
        },
        "color/neutral/300": {
          "type": "COLOR",
          "values": {
            "Value": "#b0b0b0"
          }
        },
        "color/neutral/800": {
          "type": "COLOR",
          "values": {
            "Value": "#333333"
          }
        },
        "color/neutral/850": {
          "type": "COLOR",
          "values": {
            "Value": "#232323"
          }
        },
        "color/neutral/870": {
          "type": "COLOR",
          "values": {
            "Value": "#222222"
          }
        },
        "color/neutral/880": {
          "type": "COLOR",
          "values": {
            "Value": "#202020"
          }
        },
        "color/neutral/1000": {
          "type": "COLOR",
          "values": {
            "Value": "#000000"
          }
        },
        "color/orange/400": {
          "type": "COLOR",
          "values": {
            "Value": "#e18839"
          }
        },
        "color/orange/500": {
          "type": "COLOR",
          "values": {
            "Value": "#f2903a"
          }
        },
        "color/amber/500": {
          "type": "COLOR",
          "values": {
            "Value": "#e29b32"
          }
        },
        "color/yellow/400": {
          "type": "COLOR",
          "values": {
            "Value": "#dbd44d"
          }
        },
        "color/green/400": {
          "type": "COLOR",
          "values": {
            "Value": "#8ae05e"
          }
        },
        "color/green/900": {
          "type": "COLOR",
          "values": {
            "Value": "#21361e"
          }
        },
        "color/sky/400": {
          "type": "COLOR",
          "values": {
            "Value": "#4fc5f4"
          }
        },
        "color/cyan/600": {
          "type": "COLOR",
          "values": {
            "Value": "#3c9dbb"
          }
        },
        "color/magenta/500": {
          "type": "COLOR",
          "values": {
            "Value": "#d64db6"
          }
        },
        "color/violet/400": {
          "type": "COLOR",
          "values": {
            "Value": "#bd80ff"
          }
        },
        "color/navy/600": {
          "type": "COLOR",
          "values": {
            "Value": "#335d7c"
          }
        },
        "color/navy/700": {
          "type": "COLOR",
          "values": {
            "Value": "#2a4f90"
          }
        },
        "color/cobalt/700": {
          "type": "COLOR",
          "values": {
            "Value": "#1a369d"
          }
        },
        "color/azure/500": {
          "type": "COLOR",
          "values": {
            "Value": "#4d85ff"
          }
        },
        "color/alpha/white-62": {
          "type": "COLOR",
          "values": {
            "Value": "#ffffff9e"
          }
        },
        "color/alpha/white-65": {
          "type": "COLOR",
          "values": {
            "Value": "#ffffffa6"
          }
        },
        "color/alpha/white-6": {
          "type": "COLOR",
          "values": {
            "Value": "#ffffff10"
          }
        },
        "color/alpha/black-65": {
          "type": "COLOR",
          "values": {
            "Value": "#000000a6"
          }
        },
        "color/alpha/black-62": {
          "type": "COLOR",
          "values": {
            "Value": "#0000009e"
          }
        },
        "color/alpha/black-30": {
          "type": "COLOR",
          "values": {
            "Value": "#0000004d"
          }
        },
        "color/alpha/black-20": {
          "type": "COLOR",
          "values": {
            "Value": "#00000033"
          }
        },
        "color/alpha/black-9": {
          "type": "COLOR",
          "values": {
            "Value": "#00000017"
          }
        },
        "color/alpha/grey-34": {
          "type": "COLOR",
          "values": {
            "Value": "#59595957"
          }
        },
        "color/alpha/grey-91": {
          "type": "COLOR",
          "values": {
            "Value": "#595959e8"
          }
        },
        "space/0": {
          "type": "FLOAT",
          "values": {
            "Value": 0
          }
        },
        "space/4": {
          "type": "FLOAT",
          "values": {
            "Value": 4
          }
        },
        "space/8": {
          "type": "FLOAT",
          "values": {
            "Value": 8
          }
        },
        "space/16": {
          "type": "FLOAT",
          "values": {
            "Value": 16
          }
        },
        "space/24": {
          "type": "FLOAT",
          "values": {
            "Value": 24
          }
        },
        "space/32": {
          "type": "FLOAT",
          "values": {
            "Value": 32
          }
        },
        "space/40": {
          "type": "FLOAT",
          "values": {
            "Value": 40
          }
        },
        "space/48": {
          "type": "FLOAT",
          "values": {
            "Value": 48
          }
        },
        "space/64": {
          "type": "FLOAT",
          "values": {
            "Value": 64
          }
        },
        "space/80": {
          "type": "FLOAT",
          "values": {
            "Value": 80
          }
        },
        "space/112": {
          "type": "FLOAT",
          "values": {
            "Value": 112
          }
        },
        "space/128": {
          "type": "FLOAT",
          "values": {
            "Value": 128
          }
        },
        "radius/4": {
          "type": "FLOAT",
          "values": {
            "Value": 4
          }
        },
        "radius/8": {
          "type": "FLOAT",
          "values": {
            "Value": 8
          }
        },
        "radius/24": {
          "type": "FLOAT",
          "values": {
            "Value": 24
          }
        },
        "stroke/1": {
          "type": "FLOAT",
          "values": {
            "Value": 1
          }
        },
        "stroke/2": {
          "type": "FLOAT",
          "values": {
            "Value": 2
          }
        },
        "stroke/8": {
          "type": "FLOAT",
          "values": {
            "Value": 8
          }
        },
        "size/42": {
          "type": "FLOAT",
          "values": {
            "Value": 42
          }
        },
        "size/60": {
          "type": "FLOAT",
          "values": {
            "Value": 60
          }
        },
        "font-size/12": {
          "type": "FLOAT",
          "values": {
            "Value": 12
          }
        },
        "font-size/15": {
          "type": "FLOAT",
          "values": {
            "Value": 15
          }
        },
        "font-size/16": {
          "type": "FLOAT",
          "values": {
            "Value": 16
          }
        },
        "font-size/24": {
          "type": "FLOAT",
          "values": {
            "Value": 24
          }
        },
        "font-size/33": {
          "type": "FLOAT",
          "values": {
            "Value": 33.1776008605957
          }
        },
        "font-size/40": {
          "type": "FLOAT",
          "values": {
            "Value": 39.8130989074707
          }
        },
        "font-size/48": {
          "type": "FLOAT",
          "values": {
            "Value": 47.775699615478516
          }
        },
        "font-size/57": {
          "type": "FLOAT",
          "values": {
            "Value": 57.33089828491211
          }
        },
        "font-size/69": {
          "type": "FLOAT",
          "values": {
            "Value": 68.7970962524414
          }
        },
        "line-height/12": {
          "type": "FLOAT",
          "values": {
            "Value": 12
          }
        },
        "line-height/20": {
          "type": "FLOAT",
          "values": {
            "Value": 20
          }
        },
        "line-height/24": {
          "type": "FLOAT",
          "values": {
            "Value": 24
          }
        },
        "line-height/40": {
          "type": "FLOAT",
          "values": {
            "Value": 39.8130989074707
          }
        },
        "line-height/48": {
          "type": "FLOAT",
          "values": {
            "Value": 47.775699615478516
          }
        },
        "line-height/57": {
          "type": "FLOAT",
          "values": {
            "Value": 57.33089828491211
          }
        },
        "line-height/69": {
          "type": "FLOAT",
          "values": {
            "Value": 68.7970962524414
          }
        },
        "line-height/83": {
          "type": "FLOAT",
          "values": {
            "Value": 82.55650329589844
          }
        },
        "tracking/0": {
          "type": "FLOAT",
          "values": {
            "Value": 0
          }
        },
        "tracking/0-15": {
          "type": "FLOAT",
          "values": {
            "Value": 0.15000000596046448
          }
        },
        "tracking/-0-26": {
          "type": "FLOAT",
          "values": {
            "Value": -0.26249998807907104
          }
        },
        "tracking/-0-96": {
          "type": "FLOAT",
          "values": {
            "Value": -0.9555000066757202
          }
        },
        "tracking/-1-15": {
          "type": "FLOAT",
          "values": {
            "Value": -1.1466000080108643
          }
        },
        "tracking/-1-38": {
          "type": "FLOAT",
          "values": {
            "Value": -1.3759000301361084
          }
        },
        "font-weight/400": {
          "type": "FLOAT",
          "values": {
            "Value": 400
          }
        },
        "font-weight/600": {
          "type": "FLOAT",
          "values": {
            "Value": 600
          }
        },
        "font-weight/700": {
          "type": "FLOAT",
          "values": {
            "Value": 700
          }
        },
        "blur/24": {
          "type": "FLOAT",
          "values": {
            "Value": 24
          }
        },
        "font-family/arimo": {
          "type": "STRING",
          "values": {
            "Value": "Arimo"
          }
        },
        "font-family/source-sans": {
          "type": "STRING",
          "values": {
            "Value": "Source Sans 3"
          }
        },
        "font-style/regular": {
          "type": "STRING",
          "values": {
            "Value": "Regular"
          }
        },
        "font-style/semibold": {
          "type": "STRING",
          "values": {
            "Value": "SemiBold"
          }
        },
        "font-style/bold": {
          "type": "STRING",
          "values": {
            "Value": "Bold"
          }
        },
        "color/neutral/950": {
          "type": "COLOR",
          "values": {
            "Value": "#0d0d0d"
          }
        },
        "color/neutral/100": {
          "type": "COLOR",
          "values": {
            "Value": "#f0f0f0"
          }
        },
        "color/alpha/black-6": {
          "type": "COLOR",
          "values": {
            "Value": "#00000010"
          }
        },
        "space/44": {
          "type": "FLOAT",
          "values": {
            "Value": 44
          }
        },
        "size/2": {
          "type": "FLOAT",
          "values": {
            "Value": 2
          }
        },
        "size/22": {
          "type": "FLOAT",
          "values": {
            "Value": 22
          }
        },
        "size/80": {
          "type": "FLOAT",
          "values": {
            "Value": 80
          }
        },
        "opacity/40": {
          "type": "FLOAT",
          "values": {
            "Value": 40
          }
        },
        "opacity/60": {
          "type": "FLOAT",
          "values": {
            "Value": 60
          }
        },
        "opacity/65": {
          "type": "FLOAT",
          "values": {
            "Value": 65
          }
        },
        "space/6": {
          "type": "FLOAT",
          "values": {
            "Value": 6
          }
        },
        "space/10": {
          "type": "FLOAT",
          "values": {
            "Value": 10
          }
        },
        "size/36": {
          "type": "FLOAT",
          "values": {
            "Value": 36
          }
        },
        "line-height/36": {
          "type": "FLOAT",
          "values": {
            "Value": 36
          }
        },
        "size/254": {
          "type": "FLOAT",
          "values": {
            "Value": 254
          }
        },
        "color/neutral/20": {
          "type": "COLOR",
          "values": {
            "Value": "#fafafa"
          }
        },
        "color/neutral/40": {
          "type": "COLOR",
          "values": {
            "Value": "#f5f5f5"
          }
        },
        "color/neutral/200": {
          "type": "COLOR",
          "values": {
            "Value": "#dddddd"
          }
        },
        "color/neutral/400": {
          "type": "COLOR",
          "values": {
            "Value": "#999999"
          }
        },
        "color/neutral/600": {
          "type": "COLOR",
          "values": {
            "Value": "#555555"
          }
        },
        "font-size/11": {
          "type": "FLOAT",
          "values": {
            "Value": 11
          }
        },
        "font-size/13": {
          "type": "FLOAT",
          "values": {
            "Value": 13.33329963684082
          }
        },
        "font-size/14": {
          "type": "FLOAT",
          "values": {
            "Value": 14
          }
        },
        "line-height/15": {
          "type": "FLOAT",
          "values": {
            "Value": 15.399999618530273
          }
        },
        "line-height/16": {
          "type": "FLOAT",
          "values": {
            "Value": 16
          }
        },
        "tracking/0-66": {
          "type": "FLOAT",
          "values": {
            "Value": 0.6600000262260437
          }
        },
        "space/12": {
          "type": "FLOAT",
          "values": {
            "Value": 12
          }
        },
        "size/6": {
          "type": "FLOAT",
          "values": {
            "Value": 6
          }
        },
        "size/20": {
          "type": "FLOAT",
          "values": {
            "Value": 20
          }
        },
        "size/32": {
          "type": "FLOAT",
          "values": {
            "Value": 32
          }
        },
        "font-family/dm-sans": {
          "type": "STRING",
          "values": {
            "Value": "DM Sans"
          }
        },
        "font-style/medium": {
          "type": "STRING",
          "values": {
            "Value": "Medium"
          }
        },
        "color/navy/900": {
          "type": "COLOR",
          "values": {
            "Value": "#184563"
          }
        },
        "size/729": {
          "type": "FLOAT",
          "values": {
            "Value": 729
          }
        },
        "size/589": {
          "type": "FLOAT",
          "values": {
            "Value": 589
          }
        },
        "radius/16": {
          "type": "FLOAT",
          "values": {
            "Value": 16
          }
        },
        "radius/9999": {
          "type": "FLOAT",
          "values": {
            "Value": 9999
          }
        },
        "elevation/1": {
          "type": "FLOAT",
          "values": {
            "Value": 1
          }
        },
        "elevation/2": {
          "type": "FLOAT",
          "values": {
            "Value": 3
          }
        },
        "elevation/3": {
          "type": "FLOAT",
          "values": {
            "Value": 6
          }
        },
        "elevation/4": {
          "type": "FLOAT",
          "values": {
            "Value": 8
          }
        },
        "elevation/5": {
          "type": "FLOAT",
          "values": {
            "Value": 12
          }
        },
        "blur/2": {
          "type": "FLOAT",
          "values": {
            "Value": 2
          }
        },
        "blur/6": {
          "type": "FLOAT",
          "values": {
            "Value": 6
          }
        },
        "blur/12": {
          "type": "FLOAT",
          "values": {
            "Value": 12
          }
        },
        "blur/16": {
          "type": "FLOAT",
          "values": {
            "Value": 16
          }
        },
        "font-size/23": {
          "type": "FLOAT",
          "values": {
            "Value": 23.040000915527344
          }
        },
        "font-size/28": {
          "type": "FLOAT",
          "values": {
            "Value": 27.648000717163086
          }
        },
        "line-height/28": {
          "type": "FLOAT",
          "values": {
            "Value": 27.648000717163086
          }
        },
        "line-height/33": {
          "type": "FLOAT",
          "values": {
            "Value": 33.1776008605957
          }
        },
        "space/2": {
          "type": "FLOAT",
          "values": {
            "Value": 2
          }
        },
        "color/navy/550": {
          "type": "COLOR",
          "values": {
            "Value": "#3d5f73"
          }
        },
        "color/neutral/930": {
          "type": "COLOR",
          "values": {
            "Value": "#141416"
          }
        },
        "line-height/21": {
          "type": "FLOAT",
          "values": {
            "Value": 20.799999237060547
          }
        },
        "tracking/0-24": {
          "type": "FLOAT",
          "values": {
            "Value": 0.23999999463558197
          }
        },
        "radius/0": {
          "type": "FLOAT",
          "values": {
            "Value": 0
          }
        },
        "tracking/-0-80": {
          "type": "FLOAT",
          "values": {
            "Value": -0.7962999939918518
          }
        },
        "tracking/-0-66": {
          "type": "FLOAT",
          "values": {
            "Value": -0.6636000275611877
          }
        },
        "size/18": {
          "type": "FLOAT",
          "values": {
            "Value": 18
          }
        },
        "font-size/13-0": {
          "type": "FLOAT",
          "values": {
            "Value": 13
          }
        },
        "line-height/17": {
          "type": "FLOAT",
          "values": {
            "Value": 16.899999618530273
          }
        },
        "line-height/14": {
          "type": "FLOAT",
          "values": {
            "Value": 14.300000190734863
          }
        },
        "color/alpha/black-2": {
          "type": "COLOR",
          "values": {
            "Value": "#00000005"
          }
        },
        "color/alpha/black-13": {
          "type": "COLOR",
          "values": {
            "Value": "#00000020"
          }
        },
        "color/green/checkmark": {
          "type": "COLOR",
          "values": {
            "Value": "#4fc100"
          }
        },
        "color/green/forest": {
          "type": "COLOR",
          "values": {
            "Value": "#228b22"
          }
        },
        "color/pink/pale-violet-red": {
          "type": "COLOR",
          "values": {
            "Value": "#db7093"
          }
        },
        "color/neutral/530": {
          "type": "COLOR",
          "values": {
            "Value": "#777777"
          }
        },
        "color/neutral/015": {
          "type": "COLOR",
          "values": {
            "Value": "#f9fbfd"
          }
        },
        "border-width/3": {
          "type": "FLOAT",
          "values": {
            "Value": 3
          }
        },
        "space/56": {
          "type": "FLOAT",
          "values": {
            "Value": 56
          }
        },
        "font-size/20": {
          "type": "FLOAT",
          "values": {
            "Value": 20
          }
        },
        "font-size/18": {
          "type": "FLOAT",
          "values": {
            "Value": 18
          }
        },
        "color/alpha/black-19": {
          "type": "COLOR",
          "values": {
            "Value": "#00000030"
          }
        }
      }
    },
    "portfolio-tokens": {
      "modes": [
        "Default"
      ],
      "variables": {
        "color/surface/page": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/sage/50",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/band-1": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/sage/50",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/band-2": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/teal/100",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/band-3": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/teal/200",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/band-4": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/blue/300",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/raised": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/inverse-1": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/blue/600",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/inverse-2": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/blue/800",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/inverse-3": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/870",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/card-hover": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/50",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/nav": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/preview": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/default": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/1000",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/on-inverse": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/on-inverse-muted": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/white-62",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/on-inverse-3": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/300",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/hover": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/800",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/caption": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-62",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/button": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/grey-91",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/heading/on-inverse-2": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/blue/300",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/heading/on-inverse-3": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/orange/400",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/heading/h3-on-inverse-3": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/cyan/600",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/proofing/bg": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/850",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/aprimo/bg": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/navy/600",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/aquent/bg": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/amber/500",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/boeing/bg": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/cobalt/700",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/john-deere/bg": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/green/900",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/dell/bg": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/880",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/pixelmania/bg": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/navy/700",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/on-dark/title": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/on-dark/body": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/white-62",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/on-light/title": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/1000",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/on-light/body": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/1000",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/hover/title": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/800",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/card/hover/body": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/800",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/ux": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/orange/500",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/ui": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/yellow/400",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/uxr": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/green/400",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/vis": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/sky/400",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/ai": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/magenta/500",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/dev": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/violet/400",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/redacted": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/1000",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/text": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-65",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/border": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-30",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/redacted-text": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/white-65",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/tag/redacted-border": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/white-65",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/border/card-rim": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/white-6",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/border/nav": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-9",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/border/button": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/grey-34",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/border/button-hover": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/grey-91",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/accent/nav": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/azure/500",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/icon/default": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/1000",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/effect/shadow": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-20",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/inset/xs": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/4",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/inset/sm": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/8",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/inset/md": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/inset/lg": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/inset/xl": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/inset/2xl": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/64",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/gap/xs": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/4",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/gap/sm": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/8",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/gap/md": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/gap/lg": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/gap/xl": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/gap/2xl": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/80",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/section/x": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/112",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/section/y": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/80",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero/x": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/128",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero/top": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/128",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero/bottom": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/64",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero-card/x": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/64",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero-card/top": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/64",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero-card/bottom": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/80",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/nav/x": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/32",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/card/x": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/card/top": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/card/bottom": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/mobile/x": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/mobile/section-y": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/nav/height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/60",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/icon/feature": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/42",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h1/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/69",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h1/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/83",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h1/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/-1-38",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h2/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/57",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h2/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/69",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h2/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/-1-15",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h3/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/48",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h3/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/57",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h3/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/-0-96",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h4/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h4/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/48",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h4/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h5/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/33",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h5/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h5/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/body/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/body/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/body/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/tag/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/12",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/tag/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/12",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/card/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/card/company-tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0-15",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/nav/wordmark-size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/nav/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/20",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/nav/wordmark-tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/-0-26",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/nav/link-size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/weight/regular": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-weight/400",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/weight/semibold": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-weight/600",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/weight/bold": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-weight/700",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/family/heading": {
          "type": "STRING",
          "values": {
            "Default": {
              "alias": "font-family/arimo",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/family/body": {
          "type": "STRING",
          "values": {
            "Default": {
              "alias": "font-family/source-sans",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/style/regular": {
          "type": "STRING",
          "values": {
            "Default": {
              "alias": "font-style/regular",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/style/semibold": {
          "type": "STRING",
          "values": {
            "Default": {
              "alias": "font-style/semibold",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/style/bold": {
          "type": "STRING",
          "values": {
            "Default": {
              "alias": "font-style/bold",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/icon/feature": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/blue/300",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/icon/knockout": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/nav-mobile": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/950",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/nav-mobile": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/100",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/border/card-rim-hover": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-6",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero/mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero-card/top-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/44",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero-card/x-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/32",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/section/x-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/section/y-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/nav/x-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/icon/bar-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/2",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/icon/bar-width": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/22",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/logo/width": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/80",
              "collection": "portfolio-primitives"
            }
          }
        },
        "opacity/logo-muted": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "opacity/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "opacity/tag-hover": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "opacity/60",
              "collection": "portfolio-primitives"
            }
          }
        },
        "opacity/company": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "opacity/65",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/nav/gap": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/32",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/burger/gap": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/6",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/burger/y": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/10",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/burger/x": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/8",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/hero-card/bottom-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/32",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/stack/paragraph": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/32",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/card/tags-row": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/36",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/card/preview-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/254",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/card/title-line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/card/header-bottom": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/subtle": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/20",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/table-header": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/border/hairline": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/200",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/table-label": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/400",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/highlight": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/blue/600",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/nav-muted": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/600",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/icon/button": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/grey-91",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/cell/x": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/12",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/stack/tight": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/4",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/dot": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/6",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/icon/chevron-w": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/20",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/icon/chevron-h": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/32",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/overline/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/11",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/overline/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/15",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/overline/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0-66",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/body-small/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/14",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/body-small/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/20",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/stat/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/stat/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/family/ui": {
          "type": "STRING",
          "values": {
            "Default": {
              "alias": "font-family/dm-sans",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/style/medium": {
          "type": "STRING",
          "values": {
            "Default": {
              "alias": "font-style/medium",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/heading/section": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/navy/900",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/hero/min-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/729",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/hero/min-height-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/589",
              "collection": "portfolio-primitives"
            }
          }
        },
        "radius/xs": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "radius/4",
              "collection": "portfolio-primitives"
            }
          }
        },
        "radius/sm": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "radius/8",
              "collection": "portfolio-primitives"
            }
          }
        },
        "radius/md": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "radius/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "radius/lg": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "radius/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "radius/full": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "radius/9999",
              "collection": "portfolio-primitives"
            }
          }
        },
        "border-width/sm": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "stroke/1",
              "collection": "portfolio-primitives"
            }
          }
        },
        "border-width/md": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "stroke/2",
              "collection": "portfolio-primitives"
            }
          }
        },
        "border-width/lg": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "stroke/8",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-1/y": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "elevation/1",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-1/blur": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "blur/2",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-2/y": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "elevation/2",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-2/blur": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "blur/6",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-3/y": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "elevation/3",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-3/blur": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "blur/12",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-4/y": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "elevation/4",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-4/blur": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "blur/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-5/y": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "elevation/5",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/level-5/blur": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "blur/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "elevation/inset/blur": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "blur/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/button/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/15",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/button/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/20",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/card/company-line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/prose/paragraph": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/prose/label": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/8",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/prose/list-item": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/8",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/prose/block": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/prose/block-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h1/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/48",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h1/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/57",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h1/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/-0-96",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h2/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h2/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/48",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h2/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/-0-80",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h3/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/33",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h3/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h3/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/-0-66",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h4/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/28",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h4/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/33",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h4/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h5/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/23",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h5/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/28",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale-mobile/h5/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/gap/2xs": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/2",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/feature-client": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/navy/550",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/card-colorcompare": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/930",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/feature/label-line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/21",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/feature/client-size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/12",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/feature/client-line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/feature/client-tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0-24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h6/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/28",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h6/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/33",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/h6/tracking": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "tracking/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/gap/column": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/32",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/caption/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/13",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/scale/caption/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "radius/none": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "radius/0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "size/icon/feature-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "size/18",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/feature/label-size-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/13-0",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/feature/label-line-height-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/17",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/feature/client-size-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/11",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/feature/client-line-height-mobile": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/14",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/list-card": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-2",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/border/question-card": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-13",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/icon/checkmark": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/green/checkmark",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/icon/positive": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/green/forest",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/icon/negative": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/pink/pale-violet-red",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/text/table-muted": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/530",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/surface/table-highlight": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/neutral/015",
              "collection": "portfolio-primitives"
            }
          }
        },
        "border-width/dashed-card": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "border-width/3",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/question/title/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/20",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/question/title/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/20",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/graph/axis/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/18",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/graph/point/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/24",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/graph/point/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/40",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/graph/point-mobile/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/16",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/graph/point-mobile/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/28",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/comparison-table/head/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/11",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/comparison-table/head/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/36",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/comparison-table/cell/size": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/14",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/comparison-table/cell/line-height": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "line-height/21",
              "collection": "portfolio-primitives"
            }
          }
        },
        "color/border/card-outline": {
          "type": "COLOR",
          "values": {
            "Default": {
              "alias": "color/alpha/black-19",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/graph-axis-offset": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/56",
              "collection": "portfolio-primitives"
            }
          }
        },
        "space/link-icon-inset": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "space/56",
              "collection": "portfolio-primitives"
            }
          }
        },
        "typography/component/card/size-desktop": {
          "type": "FLOAT",
          "values": {
            "Default": {
              "alias": "font-size/20",
              "collection": "portfolio-primitives"
            }
          }
        }
      }
    }
  }
}
```

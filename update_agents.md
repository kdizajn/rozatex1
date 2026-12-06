# AGENTS.md

Welcome to the **rozatex1** repository! This document provides essential context, commands, and patterns for working effectively in this codebase.

## Project Overview

`rozatex1` is a static asset collection, image processing, and web development repository for RozaTex (Ruma). It contains raw source images, design proposals, and the source code for the official website built with Astro 4, deployed on Cloudflare Pages via GitHub.

## Technical Stack & Architecture

- **Framework**: Astro 4 (static build).
- **Styling & Design**: Pure HTML, CSS, and modern CSS variables, implementing **Predlog br. 1 (Flagship retro-mekani stil)**.
- **Animations**: GSAP for subtle animations of tailoring ornaments upon scrolling.
- **Deployment**: GitHub + Cloudflare Pages.
- **Environment & Dependencies**: Lightweight and clean code without heavy dependencies. Images on the site are exclusively in `.webp` format located in `public/images/`.
- **Language**: Serbian (ekavica, latinica).

---

## Essential Commands

### Image Scraping and Optimization Pipeline
To fetch new photos from Facebook and convert them into optimized WebP images:

```bash
./skini_rozatex.sh 'https://www.facebook.com/rozatex.ruma/photos'
```

**Requirements for the script:**
- `gallery-dl` with browser cookie support (defaults to Firefox cookies; can be adjusted in the script if using Chrome).
- `cwebp` (Google WebP utilities) for image compression and resizing.

---

## Technical Gotchas & Conventions

1. **Image Dimensions & Format**: The conversion pipeline automatically resizes images to a maximum width of `1600px` (maintaining aspect ratio) and encodes them as `.webp` at quality `82` using `cwebp`.
2. **Naming Convention**: Processed web images are strictly sequential: `rozatex_001.webp`, `rozatex_002.webp`, etc., padded to 3 digits.
3. **Dependencies**: This repository relies on external CLI tools (`gallery-dl`, `cwebp`) rather than heavy Node.js runtime baggage beyond Astro. Ensure these tools are installed in the host environment before running automation scripts.

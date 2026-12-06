# AGENTS.md

Welcome to the **rozatex1** repository! This document provides essential context, commands, and patterns for working effectively in this codebase.

## Project Overview

`rozatex1` is a static asset collection and image processing repository for RozaTex (Ruma). It contains raw source images (downloaded from Facebook via gallery-dl), design proposals, and an automated script to fetch, resize, and convert images into optimized WebP formats intended for web deployment (e.g., via Astro or similar static site frameworks).

## Directory Structure

- `public/images/rozatex/` — Optimized WebP images (`rozatex_001.webp` to `rozatex_100.webp`) used directly by the website.
- `rozatex_originali/` — Raw, uncompressed source images downloaded from external sources (e.g., Facebook).
- `3 predloga/` — Design mockup proposals (`Rozatex — Predlog 1.jpg`, `Predlog 2.jpg`, `Predlog 3.jpg`).
- `skini_rozatex.sh` — Automation script for downloading and optimizing images.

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
3. **Dependencies**: This repository relies on external CLI tools (`gallery-dl`, `cwebp`) rather than Node.js/npm dependencies. Ensure these tools are installed in the host environment before running automation scripts.

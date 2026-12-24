# Mouli Arora — Personal Portfolio

A warm, minimalist, editorial personal portfolio website built with semantic **HTML**, modern **CSS**, and lightweight **JavaScript** (no build tools required).

## Quick Preview

Simply open `index.html` in any browser, or run a quick local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Folder Structure

```
portfolio new/
├── index.html          # All content, semantic structure, and editable sections
├── css/
│   └── styles.css      # Earthy palette, editorial typography, responsive layouts
├── js/
│   └── main.js         # Smooth navigation, reveals, exploring cards, modal & lightbox
└── assets/
    ├── favicon.svg
    └── images/
        ├── mouli-photo.jpg
        ├── hero-placeholder.svg
        ├── cooking.jpg
        ├── painting.jpg
        └── sketching.svg
```

## How to Personalize Your Site

Everything you'll want to edit is clearly commented in `index.html`:

1. **Update your profile photo**
   - Your photo is saved at `assets/images/mouli-photo.jpg` and framed inside the hero arch (`object-position: center 20%` in `css/styles.css`). Replace that file anytime to update your portrait.

2. **Add your real projects**
   - Search for `EDIT PROJECT CARD` in `index.html`.
   - Replace the placeholder title, description, technology tags, `GitHub Link` URL, and `Live Demo` URL.
   - To add more projects, simply duplicate one `<article class="project-card">` block.

3. **Update contact & social links**
   - Search for `EDIT CONTACT & SOCIAL PLACEHOLDERS` in `index.html` to update your email, LinkedIn, GitHub, or Instagram links (and mirror any changes in the `<footer>` and `data-email` on the **Copy Email** button).

4. **Swap gallery photos (optional)**
   - Replace `cooking.jpg`, `painting.jpg`, or `sketching.svg` inside `assets/images/` with photos of your own dishes, paintings, and sketches (updating the `src` and `data-lightbox-src` attributes in `index.html` if the file extension changes).

## Color Palette

| Role | Color | Hex |
| --- | --- | --- |
| Primary Background | Warm Ivory / Cream | `#FAF6F0` |
| Secondary Band | Soft Linen | `#F2EBE0` |
| Primary Text | Chocolate Brown | `#38261E` |
| Secondary Text | Warm Cocoa | `#5B4337` |
| Primary Accent | Sage Green | `#7C8E72` / `#5B6C52` |
| Secondary Accent | Muted Olive | `#6D7354` |
| Occasional Highlight | Soft Terracotta | `#C47B63` / `#A55E47` |

# 🎮 3D Tilt Parallax Card (with Glare)

A premium-looking, responsive 3D card built with HTML, CSS, and JavaScript. It tilts toward your cursor/touch, adds parallax depth to content, and renders a glossy glare that follows the pointer — perfect for product cards, portfolio items, or CTAs.

---

## 📑 Table of Contents

- [🎮 3D Tilt Parallax Card (with Glare)](#-3d-tilt-parallax-card-with-glare)
  - [📑 Table of Contents](#-table-of-contents)
  - [✨ Features](#-features)
  - [🖼 Preview](#-preview)
  - [📁 File Structure](#-file-structure)
  - [🌐 Live Demo](#-live-demo)
  - [⚙️ Installation](#️-installation)
  - [🚀 Usage](#-usage)
  - [🤝 Contributing](#-contributing)
  - [📬 Contact](#-contact)
  - [📄 License](#-license)

---

## ✨ Features

- 🌀 Smooth 3D tilt using pointer position
- 🌊 Parallax depth for image, text, and buttons
- ✨ Dynamic glare highlight that follows the cursor
- 📱 Touch-friendly with graceful fallback
- 🧠 Pure HTML, CSS & JavaScript (no libraries)

---

## 🖼 Preview

![3D Tilt Parallax Card Preview](demo-screenshot.png)

---

## 📁 File Structure

- `index.html`: Markup with three demo cards (`data-tilt`)
- `style.css`: 3D styles, parallax layers, glare visuals, responsive grid
- `script.js`: Pointer tracking, physics-like easing, tilt + glare logic

---

## 🌐 Live Demo

🔗 [View Live Demo](https://codewithoyem.github.io/3d-tilt-parallax-card-100daysofcode/)

---

## ⚙️ Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/codewithoyem/3d-tilt-parallax-card-100daysofcode.git
   cd 3d-tilt-parallax-card-100daysofcode

2. Open the HTML file:

    `open index.html`

---

## 🚀 Usage

1. Open the page and hover or touch a card.
2. The card tilts up to ±12°, content pops with parallax, and a glare follows your pointer.
3. Duplicate the `<article class="card" data-tilt>...</article>` block to add more items.

 Customize in script.js:

- MAX_TILT → tilt intensity (degrees)
- GLARE_MOVE → glare travel
- REST_EASE → how springy/smooth the return is

Swap images/text directly in `index.html`.

---

## 🤝 Contributing

Feel free to fork, improve, or customize!

1. Fork this repository
2. Create a new branch
3. Make your changes
4. Submit a Pull Request

---

## 📬 Contact

- Created by CODEWITHOYEM
- 📧 mailto:oyem@crisent.com
- 🌐 [oyem.crisent.com](https://oyem.crisent.com)
- 🐦 @codewithoyem

---

## 📄 License

This project is licensed under the MIT License and is available for use under the [MIT License](https://opensource.org/licenses/MIT).

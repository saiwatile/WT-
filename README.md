# Jagadambha Engineering College (JCOET) Website Redesign

Welcome to the new, modernized codebase for the Jagadambha Engineering College website. This project uses a striking, avant-garde dark theme to provide a high-end, premium experience for students, prospects, and stakeholders.

## 🚀 Overview

The goal of this modernization was to transition the site from a standard layout into an engaging, interactive, and beautifully brutalist canvas. It uses standard HTML, CSS, and JS to achieve robust cross-device support without the need for heavy external frameworks.

## 📁 Project Structure

Below is a breakdown of the core files updated and created:

*   **`index.html`** - The primary landing page featuring an interactive cursor, beautiful glassmorphic navigation, an animated manifesto, and dynamic department hover lists.
*   **`admission.html`** - A dedicated Admissions portal containing an enquiry form alongside the college leadership contact information and social media links.
*   **`fra.html`** - A localized Fees Regulating Authority (FRA) page exhibiting the B.Tech fee structure in a custom, dark-themed responsive table format.
*   **`styles/main.css`** - The foundational global stylesheet. This file drives the entire site's aesthetic, including CSS variables (colors, fonts), the global fixed header, glass dropdown menus, and footer styling.
*   **`styles/admission.css`** - A specialized stylesheet built to control the layout of the admission enquiry form and the leadership/social grid.
*   **`assets/Logo.png`** - The master logo file. Using CSS blending filters inside `main.css`, this logo is dynamically inverted and blended seamlessly into the dark background.

## ✨ Key Features & Components Built

1.  **Global Glassmorphic Header**: A permanently affixed navigation bar that elegantly blurs the content beneath it. 
    *   *How it's built*: Uses `position: fixed;` paired with `backdrop-filter: blur(10px);` and a hyper-transparent `rgba(12, 12, 12, 0.9)` background in CSS to achieve the frosted glass effect over scrolling content.

2.  **Multi-level Dropdown Navigation**: Fully styled, hover-based submenus bridging standard navigation categories without cluttering the screen. 
    *   *How it's built*: Engineered via native CSS without JavaScript. The `.dropdown-menu` is `position: absolute` with `opacity: 0` and `visibility: hidden`. Using `.dropdown:hover .dropdown-menu`, these properties transition smoothly to `1` and `visible`, paired with a slight `translateY` animation.

3.  **Modern Form Design**: The admission page utilizes a floating-label aesthetic (dark borders, off-white text, neon-orange interactive states) for the enquiry form.
    *   *How it's built*: Custom CSS attributes target `input:focus` & `textarea:focus` to transition borders gracefully from muted transparency to the core `--accent-color`.

4.  **Inverse Blending Cursor**: A visually customized trick that creates an inverted gradient cursor trail acting as a "flashlight" over text.
    *   *How it's built*: An invisible div (`.blend-cursor`) tightly follows mouse coordinates via a lightweight HTML/JS `mousemove` listener. It relies on the modern `mix-blend-mode: difference;` CSS property to fluidly invert the colors of everything beneath it.

5.  **Social Media Integrations**: Direct connections to YouTube, Facebook, and Instagram, configured strictly to open into new browser tabs securely.
    *   *How it's built*: Standard anchor tags appended with `target="_blank"` ensuring users stay on your site while navigating externally, and `rel="noopener noreferrer"` for maximum cross-site security.

6.  **Responsive FRA Table**: A bespoke structure mirroring typical table data inside a fully modern and dark aesthetic envelope.
    *   *How it's built*: The `<table>` component is customized with specific `th` padding, `border-bottom` linear dividers, and a stark outline `table-wrapper`.

## 🛠️ How to Maintain and Edit

*   **Updating Navigation**: If you ever need to add a new link or edit an existing dropdown menu (e.g., adding a new course), you must update the `<header class="main-header">` block identically across **all three** HTML pages (`index.html`, `admission.html`, `fra.html`).
*   **Changing Theme Colors**: Open `styles/main.css` and locate the `:root` pseudo-class at the very top. Changing the variables `--bg-color`, `--text-color`, or `--accent-color` will instantly change the color palette across every page.
*   **Adding New Pages**: To create a brand new page (e.g., `about.html`), simply duplicate `index.html`, erase the contents inside the `<main>` tag, and insert your new structural HTML code. Ensure you keep the `<header>` and `<footer>` intact.

## 🔗 Deployment Notes

Currently, this is a beautiful static frontend. To securely accept the data inputted into your newly designed Admission form (`admission.html`), you will need to tie the `<form action="#">` tag to a basic backend script (like PHP) or an API service (like Formspree or Netlify Forms) when hosting it live.

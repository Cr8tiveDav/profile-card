# HNG-Internship-Profile-Card

## Table of Contents

- [Project Overview](#project-overview)
- [Live Demo](#live-demo)
- [Screenshot](#screenshot)
- [Implementation](#implementations)
- [Local Setup](#local-setup-instructions)

## Project Overview

A high-fidelity, responsive Profile Card component built with semantic HTML5, modern CSS3, and Vanilla JavaScript. This project serves as a demonstration of accessible UI patterns and rigorous adherence to automated testing requirements through precise `data-testid` implementation.

## Live Demo

[View Live Demo](https://profile-card-cr8tivedav.vercel.app/)

## Screenshot

<img src="./assets/profile-card-preview.png" width="350">
<img src="./assets/mobile-profile-card-preview.png" width="350">

### Implementations

### 1. Time Implementation (Epoch/Milliseconds)

The "Current Time" display is powered by a high-frequency JavaScript interval that captures `Date.now()`.

- **Functionality:** Displays the raw epoch time in milliseconds at render.
- **Update Frequency:** Refreshes every 10ms to ensure real-time accuracy and a fluid UI tick.
- **Accessibility:** Wrapped in an `aria-live="polite"` container to ensure screen readers are notified of the dynamic content.

### 2. Semantic HTML & Accessibility

- **Structure:** Uses semantic tags including `<article>` for the card, `<figure>` for the avatar, and `<section>` for categorical interests.
- **Keyboard Navigation:** All interactive social links are fully keyboard-focusable with visible focus states.
- **Security:** External social links utilize `target="_blank"` and `rel="noopener noreferrer"`.
- **Color Contrast:** Text and background colors were selected to meet WCAG AA standards for optimal readability.

### 3. Responsiveness

The component implements a mobile-first Flexbox layout:

- **Small Screens:** Content stacks vertically for clarity.
- **Wider Screens:** Elements align to maintain a professional, balanced visual hierarchy without breaking the layout when content length varies.

## Local Setup Instructions

1. **Clone the repository:**

   ```bash
   git clone <repo link>
   ```

2. **Navigate to the project folder:**
   ```bash
   cd HNG_Internship_Profile_Card
   ```

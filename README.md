# 34 STUDIOS | High-End VFX Portfolio

![34 Studios Preview](public/preview.png)

A cinematic, single-page application (SPA) portfolio designed for a high-end Visual Effects studio. Inspired by industry leaders like Weta FX, this project prioritizes visual impact, dark aesthetics, and technical depth.

## 🌟 Concept & Aesthetics

*   **Theme**: "High-Tech Minimalist". Deep blacks, technical blues, and clean sans-serif typography.
*   **Visual Language**:
    *   **Cinematic Opening**: Custom animated loader sequence.
    *   **Immersive Hero**: Full-screen video backgrounds (Fire Simulation) with vignette overlays.
    *   **Interactive Breakdowns**: "Before & After" sliders comparing wireframes/simulations with final renders.
    *   **Micro-Interactions**: Hover effects, smooth transitions using `Framer Motion`, and detailed UI sounds/feedback visuals.

## 🛠️ Technology Stack

*   **Core**: [React 18](https://reactjs.org/) (Vite)
*   **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Routing**: React Router DOM
*   **Icons**: Lucide React

## 📂 Project Structure

```bash
src/
├── assets/         # Source assets (AI files, SVGs)
├── components/     # Reusable UI components
│   ├── Loader.jsx      # Cinematic startup sequence
│   ├── Navbar.jsx      # Sticky navigation with branding
│   ├── ShowreelModal.jsx # Video player overlay
│   └── ...
├── pages/          # Main application views
│   ├── Home.jsx        # Hero section with video bg
│   ├── Work.jsx        # Project grid
│   ├── Breakdowns.jsx  # Technical deep-dives (sliders)
│   └── Contact.jsx     # Contact form and info
├── App.jsx         # Main routing and layout logic
└── index.css       # Global styles & Tailwind directives
```

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/ItsIsrael/houdini-vfx-portfolio.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd 34-studios-vfx
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally

Start the development server:
```bash
npm run dev
```
Open **http://localhost:5173** in your browser.

## 🎨 Asset attributions
*   **Video Backgrounds**: Pexels (License: Free to use).
*   **Render Assets**: Generated via Google Gemini (AI) for demonstration purposes.


## 🌐 Live Demo

Check out the live production build here: **[34 Studios Live](https://34studios.vercel.app)**

## ✍️ Author

**Israel Ona**
*   **Role**: Lead VFX / Developer
*   **Email**: israel.ona@protonmail.com
*   **Location**: Madrid, Spain

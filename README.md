# Marketer Tools 🚀

A comprehensive suite of free, client-side marketing utilities designed for privacy, speed, and ease of use. Built with modern web standards and focused on "Marketing Engineering" best practices.

## 🌟 Overview

**Marketer Tools** provides essential utilities for digital marketers, developers, and content creators without the bloat of backend-heavy SaaS platforms. All data processing happens right in your browser—your data never leaves your device.

## 🛠️ Features

### 🔗 URL & Tracking
- **UTM Builder**: Create consistent tracking links with presets for Medium, Source, and Campaign. Saves your history locally.
- **Slugify Tool**: Instantly convert text into SEO-friendly URL slugs.
- **Questions & Answers**: (Future Idea / Placeholder)

### 📱 Visual & Social
- **QR Code Generator**: Generate fully customizable QR codes with logos, colors, and dot styles. Download as PNG or SVG.
- **Open Graph Preview**: Real-time preview of how your links will look on social media (Facebook, LinkedIn, Twitter/X).

### 🔍 SEO & Metadata
- **Meta Tag Generator**: Create and validate Title, Description, and OG tags with real-time Google & Social previews.
- **LD-JSON Generator**: Rapidly build `Schema.org` structured data for Articles to boost rich snippets.
- **Robots.txt Generator**: Configure `User-agent`, `Allow`, and `Disallow` rules with syntax validation.
- **SEO Best Practices Guide**: A built-in reference for Technical SEO, On-Page optimization, and Content Strategy.

### 📝 Content Strategy
- **Markdown Blog Template**: Generate uniform Markdown frontmatter for static site generators (Astro, Hugo, Jekyll).
- **AI Prompt Generator**: Create highly specific, effective prompts for LLMs (ChatGPT, Claude) to write better marketing copy.

## 💻 Tech Stack

- **Core**: Vanilla JavaScript (ES Modules) + Vite
- **UI Framework**: [Beer CSS](https://www.beercss.com/) (Material Design 3)
- **Routing**: Lightweight custom Hash Router
- **Persistence**: `IndexedDB` (via wrapper) & `localStorage`
- **Libraries**: `qr-code-styling`, `material-dynamic-colors`

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AlexMercedCoder/marketingtools.git
   cd marketingtools
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

### Building for Production

To create a highly optimized static build:

```bash
npm run build
```
The output will be in the `dist/` directory, ready to be deployed to Vercel, Netlify, or GitHub Pages.

## 📂 Architecture

The project follows a modular, lazy-loaded architecture to ensure fast load times:

```
src/
├── main.js           # Entry point & Router logic
├── style.css         # Global overrides & Utility classes
├── services/         # Shared services (Storage, etc.)
└── tools/            # Individual Tool Modules
    ├── qr/           # QR Generator Logic & UI
    ├── utm/          # UTM Builder Logic & UI
    ├── ...           # Other tools
```

Each tool is dynamically imported only when the user navigates to it.

## 📄 License

This project is open source and available for personal and educational use.

---
*Built with ❤️ by Alex Merced*

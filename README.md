# Command Palette Portfolio Template

A premium, keyboard-accessible, monospace command-palette portfolio template. Inspired by [skarokin.com](https://skarokin.com/) (replicated from [porty](https://github.com/skarokin/porty)) and re-engineered as a **fully customizable, zero-dependency-ready template**.

## 🌟 Features

- **Keyboard-First Interface**: Full navigation via keyboard (arrows, `Esc`, search matching, etc.).
- **Dynamic Config Driven**: Customize all details (bio, contacts, experiences, projects, top tracks, resume) via a single TypeScript configuration file (`src/lib/portfolio.config.ts`).
- **No Spotify API Required (Standard Fallback)**: Works completely out of the box without any external API access. High-fidelity static cards are shown for "Now Playing" and "Top Tracks" if dynamic integration is turned off.
- **Opt-in Spotify Integration**: Seamlessly switch to real-time dynamic Spotify data by enabling it in the config and configuring three basic environment variables.
- **Aesthetic Themes**: Easy dark/light mode toggle built with vanilla CSS variables and Tailwind CSS.
- **Tailored Fallbacks**: Company logo badges automatically render the company's first letter cleanly if no image path or component is supplied.

---

## 🛠️ Getting Started

### 1. Installation

Install Node.js dependencies:

```bash
npm install
```

### 2. Run Locally

Start the local development server:

```bash
npm run dev
```

---

## ⚙️ Customization

All customizations are managed in:
👉 **[src/lib/portfolio.config.ts](file:///Users/samirkatakamsetty/Desktop/Home/portfolio2026/src/lib/portfolio.config.ts)**

Open this file and update the following configuration object properties:

```typescript
export const portfolioConfig = {
  name: "Your Name",
  altName: "Your Title / Subtitle",
  avatarURL: "", // Supply an image path (e.g. "/avatar.png" placed in the `static/` directory) or leave blank for a fallback
  fallbackInitials: "YN",
  bioKeywords: ["about", "keywords", "for", "search"],
  resume: {
    label: "YourResumeName",
    path: "/resume.pdf", // Place your PDF resume in the `static/` directory as `resume.pdf`
    lastUpdated: "latest - May 2026",
  },
  contacts: [
    {
      type: "email",
      value: "you@example.com",
      href: "mailto:you@example.com",
      pref: "high", // 'zero' | 'low' | 'medium' | 'high'
    },
    ...
  ],
  experiences: [
    {
      company: "Acme Corp",
      title: "Software Engineer",
      date: "01/24 - today",
      logoPath: "/logos/acme.png", // Optional: Place logos in static/
      summary: [
        "Led core product development...",
        "Optimized page load times by 40%..."
      ]
    },
    ...
  ],
  projects: [
    {
      name: "awesome-project",
      description: "A cool description here.",
      date: "05/26",
      github: "https://github.com/your-username/awesome-project",
      techStack: [
        {
          tech: "SvelteKit",
          purpose: "UI architecture",
          results: "Extremely fast user experience."
        }
      ]
    }
  ],
  spotify: {
    useDynamicAPI: false, // Set to true to fetch dynamically from Spotify
    nowPlayingStatic: {
      isPlaying: true,
      title: "stung",
      artist: "brakence",
      album: "hypochondriac",
      albumImageURL: "https://i.scdn.co/image/...",
      songURL: "https://open.spotify.com/..."
    },
    topTracksStatic: [
      ...
    ]
  }
};
```

---

## 🎵 Optional: Spotify Setup

To enable real-time "Now Playing" and "Top Tracks" fetching directly from your Spotify account:

1. Set `useDynamicAPI: true` in `src/lib/portfolio.config.ts`.
2. Copy `.env.example` to `.env` in the project root:
   ```bash
   cp .env.example .env
   ```
3. Fill in your Spotify Developer credentials:
   - `SPOTIFY_CLIENT_ID`
   - `SPOTIFY_CLIENT_SECRET`
   - `SPOTIFY_REFRESH_TOKEN`

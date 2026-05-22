import type { Component } from "svelte";

export interface TechDetail {
  tech: string;
  purpose: string;
  results: string;
}

export interface Project {
  name: string;
  description: string;
  date: string;
  link?: string;
  github?: string;
  techStack: TechDetail[];
}

export interface Experience {
  company: string;
  title: string;
  date: string;
  logoPath?: string;
  logoComponent?: Component;
  hiddenKeywords?: string[];
  summary: string[];
}

export interface Contact {
  type: string;
  value: string;
  href: string;
  pref: 'zero' | 'low' | 'medium' | 'high';
}

export interface Track {
  title: string;
  artist: string;
  url: string;
  coverImageURL: string;
  albumName: string;
}

export interface SpotifyConfig {
  useDynamicAPI: boolean; // Set to true to fetch from Spotify API (requires .env configuration)
  nowPlayingStatic: {
    isPlaying: boolean;
    title: string;
    artist: string;
    album: string;
    albumImageURL: string;
    songURL: string;
  } | null;
  topTracksStatic: Track[];
}

export interface PortfolioConfig {
  name: string;
  altName?: string;
  avatarURL: string;
  fallbackInitials: string;
  bioKeywords: string[];
  resume: {
    label: string;
    path: string; // PDF path (e.g., '/SamirResume.pdf' in static or external URL)
    lastUpdated: string;
  };
  contacts: Contact[];
  experiences: Experience[];
  projects: Project[];
  spotify: SpotifyConfig;
}

export const portfolioConfig: PortfolioConfig = {
  name: "Samir Katakamsetty",
  altName: "Software Engineer",
  avatarURL: "", // Leave blank to fallback to fallbackInitials or supply an image path (e.g., "/avatar.png")
  fallbackInitials: "SK",
  bioKeywords: ["about", "samir", "katakamsetty", "developer", "engineer", "software", "bio", "location", "new jersey"],
  resume: {
    label: "SamirKatakamsettyResume",
    path: "/resume.pdf", // Users can replace the PDF file in static/resume.pdf
    lastUpdated: "latest - May 2026",
  },
  contacts: [
    {
      type: "email",
      value: "samir@example.com",
      href: "mailto:samir@example.com",
      pref: "high",
    },
    {
      type: "linkedin",
      value: "samir-katakamsetty",
      href: "https://linkedin.com/in/samir-katakamsetty",
      pref: "medium",
    },
    {
      type: "github",
      value: "samir-k",
      href: "https://github.com/samir-k",
      pref: "low",
    },
  ],
  experiences: [
    {
      company: "Google DeepMind Team",
      title: "AI & Platform Partner",
      date: "05/26 - today",
      hiddenKeywords: ["deepmind", "google", "ai", "pair programming", "agent"],
      summary: [
        "Collaborated on building next-generation agentic workflows and premium web templates.",
        "Engineered scalable solutions for modern portfolio replication with strict type-safety and elegant user experiences."
      ]
    },
    {
      company: "Cyber Security Agency",
      title: "SRE Intern",
      date: "05/25 - 01/26",
      hiddenKeywords: ["site reliability engineer", "site reliability", "security", "sre"],
      summary: [
        "Designed production-safe autoremediations for alert scaling and infrastructure self-healing.",
        "Automated system recovery pipelines, reducing mean-time-to-resolution (MTTR) by 40%."
      ]
    },
    {
      company: "Tech University",
      title: "Computer Science",
      date: "09/22 - 12/25",
      hiddenKeywords: ["computer science", "education", "school", "bs", "major"],
      summary: [
        "Studied advanced algorithms, distributed systems, and compiler design.",
        "Pioneered local tech community workshops teaching SvelteKit, React, and serverless architectures."
      ]
    }
  ],
  projects: [
    {
      name: "portfolio-template",
      description: "A premium, keyboard-accessible command-palette portfolio template replicated from skarokin.com.",
      date: "05/26 - today",
      github: "https://github.com/samir-k/portfolio-template",
      techStack: [
        {
          tech: "SvelteKit & Bits-UI",
          purpose: "Core UI Framework",
          results: "Fully accessible, beautifully animated, lightweight, and blazingly fast command dialog."
        },
        {
          tech: "Tailwind CSS",
          purpose: "Design System & Theme Control",
          results: "Pixel-perfect monospace command-bar layout with effortless dark and light mode toggle."
        },
        {
          tech: "TypeScript",
          purpose: "Robust Configuration",
          results: "Centralized configuration so users can easily customize all details without touch-editing Svelte files."
        }
      ]
    },
    {
      name: "ref:note",
      description: "A student-focused note sharing platform with real-time collaboration and horizontally-scaling websocket servers.",
      date: "08/24 - 09/24",
      link: "https://refnote.app/",
      github: "https://github.com/samir-k/ref-note",
      techStack: [
        {
          tech: "Next.js & Vercel",
          purpose: "Frontend Development",
          results: "Seamless combination of CSR and SSR with dynamic routing and serverless endpoints."
        },
        {
          tech: "Go & Firestore",
          purpose: "REST API & CRUD backend",
          results: "Front-facing REST API providing secure and fast CRUD operations."
        },
        {
          tech: "Node.js & Websocket",
          purpose: "Real-time sync",
          results: "Horizontally scalable socket servers enabling multi-user real-time document editing."
        }
      ]
    }
  ],
  spotify: {
    useDynamicAPI: false, // Set to true if you set up SPOTIFY_CLIENT_ID etc in .env
    nowPlayingStatic: {
      isPlaying: true,
      title: "stung",
      artist: "brakence",
      album: "hypochondriac",
      albumImageURL: "https://i.scdn.co/image/ab67616d00001e02cbf54392eca47bb30303db4c",
      songURL: "https://open.spotify.com/track/4OqHfFBX1Pw9DjiesyQpfK"
    },
    topTracksStatic: [
      {
        title: "stung",
        artist: "brakence",
        url: "https://open.spotify.com/track/4OqHfFBX1Pw9DjiesyQpfK",
        coverImageURL: "https://i.scdn.co/image/ab67616d00001e02cbf54392eca47bb30303db4c",
        albumName: "hypochondriac"
      },
      {
        title: "愛のゆくえ",
        artist: "Kinokoteikoku",
        url: "https://open.spotify.com/track/4nRyCgxdDjjeAFzTFclctd",
        coverImageURL: "https://i.scdn.co/image/ab67616d00001e02a91b8cbec1acfe09c34abc65",
        albumName: "愛のゆくえ"
      },
      {
        title: "Worth It",
        artist: "beabadoobee",
        url: "https://open.spotify.com/track/3r1qdSsvJEwiMKHeCWapMM",
        coverImageURL: "https://i.scdn.co/image/ab67616d00001e02942201cac6bfe1367b017286",
        albumName: "Fake It Flowers"
      }
    ]
  }
};

/**
 * V2 MASTERCRAFT PORTFOLIO CONFIG — ENGLISH (75% CREATOR + SHOWREEL / 25% CRAFT + CONTACT)
 * -----------------------------------------------------------------------------------------
 * Single source of truth for the English edition at https://maxkosarev.com/en/.
 * To wire up a real showreel video file, set showreel.videoUrl
 * (e.g., "../assets/showreel-real.mp4") — the player and scroll deck will pick it up automatically.
 */

window.V2_PORTFOLIO = {
  creator: {
    firstName: "Max",
    lastName: "Kosarev",
    fullName: "Max Kosarev",
    monogram: "MK",
    role: "Director of Photography & Commercial Filmmaker",
    roleEn: "Director of Photography · Commercial Filmmaker",
    tagline: "Crafting commercials, event films, and music videos that hold attention from the first frame — uniting live cinema cameras, sharp editorial pacing, and commercial AI video production in one seamless pipeline.",
    microBio: "5 years in commercial production · 40+ completed projects. Based in Moscow, partnering with brands, agencies, and artists across Europe & the US.",
    craftLines: [
      "Commercials, events, music videos, and international campaigns for Europe & the US",
      "Camera gear: Sony FX3, Blackmagic Pocket Cinema Camera 6K, DJI stabilization & aerial",
      "Post-production & skills: editing, DaVinci Resolve Studio color grading, and commercial AI video production"
    ],
    portraits: {
      monolith: "../assets/hero-max-kosarev.webp"
    }
  },

  showreel: {
    title: "Showreel 2025 / 2026",
    duration: "01:14",
    aspect: "2.39:1",
    videoUrl: "", // Plug in a real .mp4 here — e.g., "../assets/showreel-demo.mp4"
    poster: "../assets/hero-showreel.webp",
    chapters: [
      { time: "00:00", label: "Intro · Night Mist", optics: "Cooke 40mm · T2.3", image: "../assets/hero-showreel.webp" },
      { time: "00:14", label: "Aurum · Fashion", optics: "Alexa Mini LF · 2.39:1", image: "../assets/case-fashion-aurum.webp" },
      { time: "00:28", label: "Kinetic · Motion", optics: "RED 8K · Atlas 32mm", image: "../assets/case-auto-kinetic.webp" },
      { time: "00:41", label: "Private Gala · Live", optics: "Leica 28mm · Documentary", image: "../assets/event-gala-atmosphere.webp" },
      { time: "00:54", label: "Mira · Stage Light", optics: "Leica R 50mm · f/1.4", image: "../assets/case-music-mira.webp" },
      { time: "01:03", label: "North · 16mm Poetry", optics: "Bolex H16 · Kodak 250D", image: "../assets/case-doc-north.webp" }
    ]
  },

  // 5 compact flagship works on the main page (zero copy clutter)
  featuredWorks: [
    {
      id: "aurum",
      title: "Aurum — Silence of Metal",
      category: "Fashion Film",
      year: "2026",
      duration: "01:48",
      optics: "Cooke Anamorphic 40mm",
      image: "../assets/case-fashion-aurum.webp",
      alt: "Aurum fashion film: model in a dark coat standing inside a shaft of sunlight in a concrete space",
      note: "Image campaign for a fine jewelry house. One hard beam of light and anamorphic depth."
    },
    {
      id: "kinetic",
      title: "Kinetic EV — Night Pulse",
      category: "Commercial",
      year: "2026",
      duration: "00:45",
      optics: "Atlas Orion 32mm",
      image: "../assets/case-auto-kinetic.webp",
      alt: "Kinetic EV commercial spot: electric coupe on a wet mountain road at dusk",
      note: "Dynamic automotive spot filmed from a low camera rig on wet asphalt."
    },
    {
      id: "mira",
      title: "Mira — Through the Haze",
      category: "Music Video",
      year: "2025",
      duration: "03:24",
      optics: "Leica R 50mm f/1.4",
      image: "../assets/case-music-mira.webp",
      alt: "Mira music video: dancer framed in volumetric stage lighting and haze",
      note: "Choreographed music film captured in one continuous breathing camera move."
    },
    {
      id: "north",
      title: "Northern Wind",
      category: "Brand Doc · 16mm",
      year: "2025",
      duration: "12:10",
      optics: "Bolex 16mm + Sigma 24mm",
      image: "../assets/case-doc-north.webp",
      alt: "Documentary film frame on the North Sea coast with a lighthouse keeper",
      note: "Short brand documentary woven with authentic 16mm celluloid sequences."
    },
    {
      id: "forma",
      title: "Forma — Light & Stone",
      category: "Architecture",
      year: "2025",
      duration: "01:15",
      optics: "Zeiss Supreme 29mm",
      image: "../assets/case-arch-forma.webp",
      alt: "Forma architectural film: travertine pavilion reflected in water at sunset",
      note: "Meditative architectural portrait shaped solely by shifting natural sunlight."
    }
  ],

  // Deep-dive archive (opens on click when clients want to explore events, stills, and personal work)
  archive: {
    events: [
      {
        title: "Private Evening Reception · Contemporary Art Gallery",
        meta: "Event Stills & Aftermovie · Leica Q3 / Sony FX3",
        year: "2026",
        image: "../assets/event-gala-atmosphere.webp",
        alt: "Private evening reception inside an architectural gallery with warm light and candid guest energy"
      },
      {
        title: "Live Audiovisual Performance · Main Stage",
        meta: "Concert Film & Stills · 24fps",
        year: "2026",
        image: "../assets/event-concert-stage.webp",
        alt: "Atmospheric live concert frame cut by volumetric stage beams"
      },
      {
        title: "Backstage at a Private Runway · Fashion Presentation",
        meta: "Backstage Documentary · 35mm Look",
        year: "2025",
        image: "../assets/event-fashion-backstage.webp",
        alt: "Intimate documentary frame backstage at a fashion presentation in soft side light"
      },
      {
        title: "Atelier Noir · Daytime Presentation & Reels Series",
        meta: "Event Reels & Lookbook · 9:16",
        year: "2026",
        image: "../assets/case-content-atelier.webp",
        alt: "Model in motion wearing a leather trench during a daytime fashion presentation"
      }
    ],
    creative: [
      {
        title: "Shore of Silence · Personal Film Study",
        meta: "Personal 35mm Essay · Director / DP",
        year: "2026",
        image: "../assets/case-doc-north.webp",
        alt: "Poetic personal film still: lone figure beside a misty northern lake at dawn"
      },
      {
        title: "Northern Wind · 16mm Outtakes",
        meta: "Kodak Vision3 250D · Field Study",
        year: "2025",
        image: "../assets/case-doc-north.webp",
        alt: "16mm documentary expedition frame near a coastal lighthouse"
      },
      {
        title: "Night Monologue · Anamorphic Lens Test",
        meta: "Cooke Anamorphic 40mm · Night Study",
        year: "2026",
        image: "../assets/hero-showreel.webp",
        alt: "Nocturnal optical study after rain with warm headlights and subtle anamorphic flare"
      },
      {
        title: "Light & Space · Architectural Series",
        meta: "Natural Light Study · 29mm",
        year: "2025",
        image: "../assets/case-arch-forma.webp",
        alt: "Minimalist architectural interplay of shadow across warm travertine"
      }
    ],
    commercial: [
      {
        title: "Aurum Fine Jewelry",
        meta: "Fashion Campaign · 2.39:1",
        year: "2026",
        image: "../assets/case-fashion-aurum.webp",
        alt: "Aurum fine jewelry campaign still"
      },
      {
        title: "Kinetic Motors EV",
        meta: "Commercial TV & OLV Spot",
        year: "2026",
        image: "../assets/case-auto-kinetic.webp",
        alt: "Kinetic EV commercial spot frame"
      },
      {
        title: "Mira — Through the Haze",
        meta: "Music Video · Independent Release",
        year: "2025",
        image: "../assets/case-music-mira.webp",
        alt: "Mira music video still"
      },
      {
        title: "Atelier Noir Collection Drop",
        meta: "8 × Vertical Reels System",
        year: "2026",
        image: "../assets/case-content-atelier.webp",
        alt: "Atelier Noir vertical Reels series still"
      }
    ]
  },

  formats: [
    {
      id: "pilot-72h",
      title: "72-Hour Launch Teaser / Paid Agency Pilot",
      priceUsd: "$750 (agencies, 15–20s) / $1,500 (SaaS & brands, 30–40s + 2 hooks)",
      turnaround: "3–5 days"
    },
    {
      id: "hero-film",
      title: "Hero Product Film (remote) / Turnkey Production",
      priceUsd: "$2,500–$4,500",
      turnaround: "7–14 days"
    },
    {
      id: "retainer-engine",
      title: "Monthly Video & AI-Hybrid Post Engine (retainer)",
      priceUsd: "$2,000–$3,500/mo",
      turnaround: "30-day cycle"
    }
  ],

  contacts: {
    telegramHandle: "@makskosarev",
    telegramUrl: "https://t.me/makskosarev",
    email: "hi@maxkosarev.com",
    instagramUrl: "https://instagram.com/maks.kosarev",
    vimeoUrl: "",
    city: "Moscow · Europe · US"
  }
};

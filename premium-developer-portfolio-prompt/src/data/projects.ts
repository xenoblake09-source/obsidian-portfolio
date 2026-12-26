
export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  image: string;
  liveUrl?: string;
  tags: string[];
  year: string;
  status: "Live" | "In Development";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "ps6-concept",
    number: "01",
    title: "PS6 Concept",
    subtitle: "experience",
    description:
      "An unofficial futuristic gaming-console concept featuring cinematic visuals, interactive 3D elements and scroll-based storytelling.",
    category: "Interactive Concept",
    image: "/images/ps6-project.jpg",
    liveUrl: "https://cinematic-ps6-concept.vercel.app/",
    tags: ["3D Web", "Interactive Design", "Cinematic Animation"],
    year: "2026",
    status: "Live",
    featured: true,
  },

  {
  id: "kage",
  number: "04",
  title: "KAGE",
  subtitle: "THE LAST SAMURAI",
  description:
    "An immersive cinematic anime experience inspired by Japanese samurai culture, featuring original characters, dark fantasy visuals, and scroll-driven animations.",
  category: "Creative Experience",
  image: "/images/kage-project.jpg",
  liveUrl: "https://cinematic-anime-samurai-website.vercel.app/",
  tags: [
    "Anime Design",
    "GSAP Animation",
    "Interactive UI",
    "Cinematic Web"
  ],
  year: "2026",
  status: "In Development",
  featured: true
},
  // NEW PROJECTS: Add your future projects below.
  // Example BMW project — replace details after deployment.
  /*
  {
    id: "bmw-m4",
    number: "02",
    title: "BMW M4 Competition",
    subtitle: "the ultimate drive",
    description:
      "A cinematic automotive experience with immersive visuals and interactive animations.",
    category: "Automotive Experience",
    image: "/images/bmw-project.jpg",
    liveUrl: "https://YOUR-BMW-WEBSITE.vercel.app/",
    tags: ["Automotive", "3D Web", "GSAP"],
    year: "2027",
    status: "Live",
  },
  */
];

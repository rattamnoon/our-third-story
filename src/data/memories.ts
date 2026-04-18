export type Memory = {
  year: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
};

export const memories: Memory[] = [
  {
    year: "2022",
    title: "The beginning",
    description: "A first spark, a first chapter, and the feeling that something beautiful was starting.",
    image: "/memories/year-2022.svg",
    tags: ["first glance", "late night texts"],
  },
  {
    year: "2023",
    title: "The rhythm",
    description: "Shared routines, shared laughter, and the first time the story felt like home.",
    image: "/memories/year-2023.svg",
    tags: ["weekend walks", "shared playlists"],
  },
  {
    year: "2024",
    title: "The expansion",
    description: "The story widened into travel, growth, and the kind of love that makes a life bigger.",
    image: "/memories/year-2024.svg",
    tags: ["new cities", "new dreams"],
  },
  {
    year: "2025",
    title: "The promise",
    description: "A milestone year with the quiet certainty that this is still only the beginning.",
    image: "/memories/year-2025.svg",
    tags: ["promise", "future"],
  },
];

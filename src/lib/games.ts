export interface Game {
  id: string;
  title: string;
  genre: string;
  year: string;
  image: string;
  heroImage: string;
  description: string;
  longDescription: string;
  features: string[];
  platforms: string[];
  rating?: string;
  awards?: string[];
}

export const games: Game[] = [
  {
    id: "echoes-of-eternity",
    title: "Echoes of Eternity",
    genre: "Action RPG",
    year: "2020",
    image: `${import.meta.env.BASE_URL}images/game-1.jpg`,
    heroImage: `${import.meta.env.BASE_URL}images/game-1.jpg`,
    description:
      "A sweeping journey through time and memory, where every choice echoes across millennia.",
    longDescription: `In Echoes of Eternity, you are the last Guardian of Time, tasked with preventing the unraveling of reality itself. Travel through beautifully realized epochs—from ancient temples shrouded in mist to neon-drenched futures on the brink of collapse.

Every decision you make ripples through time, affecting characters, civilizations, and the very fabric of existence. The game weaves a deeply personal narrative with epic scope, asking profound questions about memory, identity, and the choices that define us.

With over 80 hours of story content, a revolutionary combat system that evolves with your temporal powers, and an orchestral score recorded with the London Symphony Orchestra, Echoes of Eternity is our most ambitious work yet.`,
    features: [
      "80+ hours of branching narrative",
      "Revolutionary time-manipulation combat",
      "12 distinct historical eras to explore",
      "Dynamic world that responds to your choices",
      "Original orchestral score",
    ],
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    rating: "9.2/10",
    awards: ["Game of the Year 2020", "Best Narrative", "Best Art Direction"],
  },
  {
    id: "silent-meridian",
    title: "Silent Meridian",
    genre: "Atmospheric Horror",
    year: "2022",
    image: `${import.meta.env.BASE_URL}images/game-2.jpg`,
    heroImage: `${import.meta.env.BASE_URL}images/game-2.jpg`,
    description:
      "In the space between heartbeats, terror finds its home. Where silence speaks louder than screams.",
    longDescription: `Silent Meridian redefines atmospheric horror through restraint and suggestion. You play as Elara Chen, a sound designer who returns to her childhood home after her mother's mysterious death, only to discover that the house has changed—and so has she.

Rather than relying on jump scares, Silent Meridian builds dread through absence. The things you cannot see, cannot hear, cannot understand become sources of mounting terror. The game uses revolutionary audio technology to create spaces that feel alive with hidden presence.

Every playthrough reveals new layers of the narrative, with multiple endings that recontextualize everything you thought you knew. This is horror for those who appreciate slow-burn tension and psychological depth over cheap thrills.`,
    features: [
      "Groundbreaking spatial audio design",
      "Non-linear narrative exploration",
      "Multiple endings with New Game+ revelations",
      "Psychological horror without jump scares",
      "Photorealistic Victorian environment",
    ],
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    rating: "9.0/10",
    awards: ["Best Horror Game 2022", "Best Sound Design", "Best Atmosphere"],
  },
  {
    id: "crimson-dawn",
    title: "Crimson Dawn",
    genre: "Open World Adventure",
    year: "2024",
    image: `${import.meta.env.BASE_URL}images/game-3.jpg`,
    heroImage: `${import.meta.env.BASE_URL}images/game-3.jpg`,
    description:
      "From the ashes of the old world, a new day rises. Explore, survive, and rebuild.",
    longDescription: `Three hundred years after the Collapse, humanity endures in scattered communities among the ruins of a once-great civilization. In Crimson Dawn, you are a Pathfinder—one of the brave few who ventures into the dangerous wilds to find the resources and knowledge your people need to survive.

Unlike other survival games, Crimson Dawn focuses on hope rather than despair. Your choices shape the future of your community, influencing its culture, technology, and relationships with neighboring settlements. The world is dangerous but beautiful, filled with mysteries left behind by our ancestors.

With a living world that evolves based on player actions across the community, emergent storytelling systems that create unique experiences, and a deep crafting system rooted in real science, Crimson Dawn offers hundreds of hours of meaningful exploration and discovery.`,
    features: [
      "500+ square kilometers of explorable world",
      "Community-building with meaningful consequences",
      "Science-based crafting and technology",
      "Dynamic weather and seasonal systems",
      "Cooperative multiplayer for up to 4 players",
    ],
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    rating: "9.4/10",
    awards: ["Most Anticipated 2024", "Best Open World"],
  },
  {
    id: "void-walker",
    title: "Void Walker",
    genre: "Sci-Fi Exploration",
    year: "Coming 2026",
    image: `${import.meta.env.BASE_URL}images/game-4.jpg`,
    heroImage: `${import.meta.env.BASE_URL}images/game-4.jpg`,
    description:
      "Beyond the edge of known space lies something waiting. Something ancient. Something alive.",
    longDescription: `Humanity's first faster-than-light vessel, the ESV Prometheus, has made contact with something at the edge of the galaxy. Something that has been waiting for us. In Void Walker, you are among the crew sent to investigate—and what you find will change everything we thought we knew about our place in the universe.

Void Walker combines the isolated horror of deep space with the wonder of cosmic discovery. Explore derelict alien structures older than our solar system, piece together the history of civilizations that rose and fell before Earth existed, and confront the terrifying implications of what lies beyond.

With a focus on environmental storytelling, hard science fiction atmosphere, and a narrative that rewards observation and curiosity, Void Walker represents our most ambitious project yet—a meditation on humanity's cosmic insignificance and eternal hope.`,
    features: [
      "Vast alien environments to explore",
      "Hard sci-fi atmosphere and worldbuilding",
      "Environmental storytelling and discovery",
      "Zero-gravity exploration mechanics",
      "Original score by award-winning composer",
    ],
    platforms: ["PC", "PlayStation 5", "Xbox Series X", "PC VR"],
  },
];

export function getGame(id: string): Game | undefined {
  return games.find((game) => game.id === id);
}

export function getAllGameIds(): string[] {
  return games.map((game) => game.id);
}

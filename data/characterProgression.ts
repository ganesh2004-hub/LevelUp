export interface CharacterStage {
  level: number;
  title: string;
  description: string;
  emoji: string;
  items: string[];
  environment: string;
  color: string;
  backgroundGradient: string[];
  glowColor: string;
  particles?: string;
  humanImage: string;
  storySteps: StoryStep[];
}

export interface StoryStep {
  text: string;
  duration: number;
}

export const CHARACTER_STAGES: CharacterStage[] = [
  {
    level: 0,
    title: "Primitive Wanderer",
    description: "Lost in the wild, beginning your journey with nothing",
    emoji: "🌲",
    items: [],
    environment: "Primordial Forest",
    color: "#1a4d2e",
    backgroundGradient: ["#0a0f0d", "#1a2f1f", "#0d1f14"],
    glowColor: "#2d5016",
    particles: "leaves",
    humanImage: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80",
    storySteps: [
      { text: "In the beginning, there was only wilderness...", duration: 2000 },
      { text: "A lone figure wanders through the ancient forest", duration: 2500 },
      { text: "With nothing but instinct and hope", duration: 2000 },
      { text: "The journey of evolution begins", duration: 2500 }
    ]
  },
  {
    level: 2,
    title: "Fire Keeper",
    description: "Discovered the sacred flame that lights the darkness",
    emoji: "🔥",
    items: ["Fire Pit", "Stone Knife"],
    environment: "Firelit Clearing",
    color: "#ff6b35",
    backgroundGradient: ["#1a0f0a", "#2d1810", "#1f1108"],
    glowColor: "#ff8c42",
    particles: "embers",
    humanImage: "https://images.unsplash.com/photo-1476304884326-cd2c88572c5f?w=800&q=80",
    storySteps: [
      { text: "Cold nights brought desperate measures", duration: 2000 },
      { text: "Striking stones together, sparks fly", duration: 2500 },
      { text: "The first flame ignites!", duration: 2000 },
      { text: "Warmth, light, and hope are born", duration: 2500 },
      { text: "Humanity's greatest discovery complete", duration: 2000 }
    ]
  },
  {
    level: 4,
    title: "Cave Dweller",
    description: "Found shelter from the elements in mountain caves",
    emoji: "🪨",
    items: ["Cave Shelter", "Hunting Spear", "Animal Furs"],
    environment: "Mountain Cave",
    color: "#696969",
    backgroundGradient: ["#0d0d0f", "#1a1a1e", "#12121a"],
    glowColor: "#a8a8a8",
    particles: "dust",
    humanImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    storySteps: [
      { text: "The mountains offer protection", duration: 2000 },
      { text: "A cave is found among the rocks", duration: 2500 },
      { text: "The first true home is established", duration: 2000 },
      { text: "Safety from predators and storms", duration: 2500 }
    ]
  },
  {
    level: 6,
    title: "Tribal Hunter",
    description: "Master of the hunt, provider for your tribe",
    emoji: "🏹",
    items: ["Bow & Arrows", "Tribal Markings", "Bone Necklace"],
    environment: "Hunting Grounds",
    color: "#8b6914",
    backgroundGradient: ["#0f1108", "#1a1d10", "#14180c"],
    glowColor: "#b8860b",
    particles: "arrows",
    humanImage: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80",
    storySteps: [
      { text: "Survival requires better tools", duration: 2000 },
      { text: "Wood is bent, string is tied", duration: 2500 },
      { text: "The first arrow flies true", duration: 2000 },
      { text: "The hunt is successful!", duration: 2500 },
      { text: "A provider for the tribe is born", duration: 2000 }
    ]
  },
  {
    level: 8,
    title: "Hut Builder",
    description: "Crafted your first home from wood and stone",
    emoji: "🛖",
    items: ["Wooden Hut", "Stone Tools", "Water Jug"],
    environment: "Riverside Camp",
    color: "#8b5a3c",
    backgroundGradient: ["#0a0e14", "#15232e", "#0d1621"],
    glowColor: "#cd853f",
    particles: "water",
    humanImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    storySteps: [
      { text: "By the river, a vision emerges", duration: 2000 },
      { text: "Wood is gathered, stones are placed", duration: 2500 },
      { text: "The first structure takes shape", duration: 2000 },
      { text: "A permanent home is complete", duration: 2500 },
      { text: "No more wandering in the cold", duration: 2000 }
    ]
  },
  {
    level: 10,
    title: "Farmer",
    description: "Learned to cultivate the land and grow crops",
    emoji: "🌾",
    items: ["Farm Plot", "Plow", "Seeds", "Wheat"],
    environment: "Fertile Fields",
    color: "#6b8e23",
    backgroundGradient: ["#0d1108", "#1a2410", "#121a0c"],
    glowColor: "#9acd32",
    particles: "wheat",
    humanImage: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
    storySteps: [
      { text: "The earth holds great secrets", duration: 2000 },
      { text: "Seeds are planted with hope", duration: 2500 },
      { text: "Patience as sprouts emerge", duration: 2000 },
      { text: "The harvest arrives!", duration: 2500 },
      { text: "Food for seasons to come", duration: 2000 }
    ]
  },
  {
    level: 12,
    title: "Village Craftsman",
    description: "Mastered pottery, weaving, and metalwork",
    emoji: "🏺",
    items: ["Workshop", "Pottery Wheel", "Bronze Tools", "Loom"],
    environment: "Village Square",
    color: "#cd7f32",
    backgroundGradient: ["#0f0d0a", "#1e1810", "#16120d"],
    glowColor: "#daa520",
    particles: "sparks",
    humanImage: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?w=800&q=80",
    storySteps: [
      { text: "Simple survival is not enough", duration: 2000 },
      { text: "Clay is shaped, metal is forged", duration: 2500 },
      { text: "Art and craft unite", duration: 2000 },
      { text: "A master craftsman is born", duration: 2500 }
    ]
  },
  {
    level: 14,
    title: "Merchant Trader",
    description: "Established trade routes and wealth",
    emoji: "⚖️",
    items: ["Stone House", "Cart & Horse", "Gold Coins", "Trade Goods"],
    environment: "Market Town",
    color: "#b8860b",
    backgroundGradient: ["#0d0a08", "#1a140f", "#140f0a"],
    glowColor: "#ffd700",
    particles: "coins",
    humanImage: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    storySteps: [
      { text: "Goods must travel far and wide", duration: 2000 },
      { text: "Routes are mapped, deals are struck", duration: 2500 },
      { text: "Gold flows like water", duration: 2000 },
      { text: "Wealth and prosperity achieved", duration: 2500 }
    ]
  },
  {
    level: 16,
    title: "Castle Lord",
    description: "Built a fortress and commanded respect",
    emoji: "🏰",
    items: ["Stone Castle", "Armor", "Sword", "Banner"],
    environment: "Medieval Kingdom",
    color: "#708090",
    backgroundGradient: ["#0a0a0f", "#141420", "#0e0e18"],
    glowColor: "#4682b4",
    particles: "flags",
    humanImage: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&q=80",
    storySteps: [
      { text: "Power demands a stronghold", duration: 2000 },
      { text: "Stone walls rise to the sky", duration: 2500 },
      { text: "A banner flies with pride", duration: 2000 },
      { text: "Lord of all you survey", duration: 2500 }
    ]
  },
  {
    level: 18,
    title: "Renaissance Scholar",
    description: "Embraced art, science, and philosophy",
    emoji: "📚",
    items: ["Library", "Telescope", "Paintings", "Manuscripts"],
    environment: "Academy of Arts",
    color: "#8b4789",
    backgroundGradient: ["#0f0a12", "#1c1428", "#140e1a"],
    glowColor: "#9370db",
    particles: "books",
    humanImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
    storySteps: [
      { text: "Knowledge is the true power", duration: 2000 },
      { text: "Books reveal the universe's secrets", duration: 2500 },
      { text: "Art captures the soul", duration: 2000 },
      { text: "A renaissance mind awakens", duration: 2500 }
    ]
  },
  {
    level: 20,
    title: "Explorer Captain",
    description: "Sailed across oceans to discover new worlds",
    emoji: "⛵",
    items: ["Sailing Ship", "Compass", "World Map", "Spyglass"],
    environment: "Open Seas",
    color: "#4682b4",
    backgroundGradient: ["#08131a", "#0f2536", "#0a1a28"],
    glowColor: "#5f9ea0",
    particles: "waves",
    humanImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    storySteps: [
      { text: "The horizon calls with mystery", duration: 2000 },
      { text: "Sails catch wind, journey begins", duration: 2500 },
      { text: "New lands discovered!", duration: 2000 },
      { text: "The world expands infinitely", duration: 2500 }
    ]
  },
  {
    level: 22,
    title: "Industrial Tycoon",
    description: "Harnessed steam power and machinery",
    emoji: "⚙️",
    items: ["Factory", "Steam Engine", "Railway", "Telegraph"],
    environment: "Industrial City",
    color: "#5f6a6a",
    backgroundGradient: ["#0a0a0d", "#141418", "#0e0e11"],
    glowColor: "#708090",
    particles: "steam",
    humanImage: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=800&q=80",
    storySteps: [
      { text: "The age of machines arrives", duration: 2000 },
      { text: "Steam powers the future", duration: 2500 },
      { text: "Factories transform the world", duration: 2000 },
      { text: "Industry reigns supreme", duration: 2500 }
    ]
  },
  {
    level: 24,
    title: "Inventor Genius",
    description: "Created machines that changed the world",
    emoji: "💡",
    items: ["Laboratory", "Electricity", "Light Bulb", "Radio"],
    environment: "Innovation Lab",
    color: "#ffa500",
    backgroundGradient: ["#1a1008", "#2d1f10", "#1f1509"],
    glowColor: "#ffb347",
    particles: "lightning",
    humanImage: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
    storySteps: [
      { text: "Imagination sparks creation", duration: 2000 },
      { text: "Electricity flows through wires", duration: 2500 },
      { text: "Light conquers darkness", duration: 2000 },
      { text: "Innovation transforms civilization", duration: 2500 }
    ]
  },
  {
    level: 26,
    title: "Aviation Pioneer",
    description: "Conquered the skies with flying machines",
    emoji: "✈️",
    items: ["Airplane", "Hangar", "Parachute", "Flight Goggles"],
    environment: "Sky Realm",
    color: "#87ceeb",
    backgroundGradient: ["#0a1420", "#14273d", "#0d1a2e"],
    glowColor: "#00bfff",
    particles: "clouds",
    humanImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    storySteps: [
      { text: "Humanity dreams of flight", duration: 2000 },
      { text: "Wings are crafted with care", duration: 2500 },
      { text: "The first flight succeeds!", duration: 2000 },
      { text: "The sky is no longer the limit", duration: 2500 }
    ]
  },
  {
    level: 28,
    title: "Modern Entrepreneur",
    description: "Built a business empire in the digital age",
    emoji: "💼",
    items: ["Skyscraper Office", "Luxury Car", "Smartphone", "Private Jet"],
    environment: "Metropolitan Hub",
    color: "#2c3e50",
    backgroundGradient: ["#0a0d12", "#141a24", "#0e1218"],
    glowColor: "#34495e",
    particles: "cars",
    humanImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
    storySteps: [
      { text: "The digital age demands vision", duration: 2000 },
      { text: "Business empires rise", duration: 2500 },
      { text: "Success multiplies exponentially", duration: 2000 },
      { text: "Global influence achieved", duration: 2500 }
    ]
  },
  {
    level: 30,
    title: "Tech Visionary",
    description: "Leading innovation in AI and computing",
    emoji: "💻",
    items: ["Tech Campus", "Supercomputer", "VR Lab", "AI Assistant"],
    environment: "Silicon Valley",
    color: "#1e3a8a",
    backgroundGradient: ["#08101c", "#10213f", "#0b1629"],
    glowColor: "#3b82f6",
    particles: "code",
    humanImage: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80",
    storySteps: [
      { text: "Technology shapes reality", duration: 2000 },
      { text: "AI learns and grows", duration: 2500 },
      { text: "Virtual worlds emerge", duration: 2000 },
      { text: "The future is now", duration: 2500 }
    ]
  },
  {
    level: 32,
    title: "Robotics Master",
    description: "Created autonomous machines and androids",
    emoji: "🤖",
    items: ["Robot Factory", "Android Companion", "Nano Tech", "Neural Link"],
    environment: "Automated City",
    color: "#6366f1",
    backgroundGradient: ["#0d0a1a", "#1a1435", "#120e24"],
    glowColor: "#818cf8",
    particles: "circuits",
    humanImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
    storySteps: [
      { text: "Machines gain consciousness", duration: 2000 },
      { text: "Robots walk among us", duration: 2500 },
      { text: "Human and machine unite", duration: 2000 },
      { text: "A new species is born", duration: 2500 }
    ]
  },
  {
    level: 34,
    title: "Quantum Physicist",
    description: "Unlocked the mysteries of quantum mechanics",
    emoji: "⚛️",
    items: ["Quantum Lab", "Particle Accelerator", "Quantum Computer", "Dark Matter Detector"],
    environment: "Research Complex",
    color: "#8b5cf6",
    backgroundGradient: ["#0f0a1c", "#1f1438", "#150e28"],
    glowColor: "#a78bfa",
    particles: "atoms",
    humanImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    storySteps: [
      { text: "Reality bends at the quantum level", duration: 2000 },
      { text: "Particles dance in superposition", duration: 2500 },
      { text: "The universe reveals its secrets", duration: 2000 },
      { text: "Physics transcended", duration: 2500 }
    ]
  },
  {
    level: 36,
    title: "Space Cadet",
    description: "Trained for humanity's greatest journey",
    emoji: "👨‍🚀",
    items: ["Space Suit", "Training Pod", "Oxygen System", "Rocket Badge"],
    environment: "Space Academy",
    color: "#ec4899",
    backgroundGradient: ["#1a0814", "#2d1028", "#1f0a1a"],
    glowColor: "#f472b6",
    particles: "stars",
    humanImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80",
    storySteps: [
      { text: "Earth is no longer enough", duration: 2000 },
      { text: "Training begins for the cosmos", duration: 2500 },
      { text: "Body and mind adapt", duration: 2000 },
      { text: "Ready for the final frontier", duration: 2500 }
    ]
  },
  {
    level: 38,
    title: "Astronaut",
    description: "Left Earth behind and touched the cosmos",
    emoji: "🚀",
    items: ["Spacecraft", "Mission Control Link", "Satellite", "Moon Rock"],
    environment: "Lunar Base",
    color: "#60a5fa",
    backgroundGradient: ["#0a0a14", "#141428", "#0e0e1a"],
    glowColor: "#93c5fd",
    particles: "meteorites",
    humanImage: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=800&q=80",
    storySteps: [
      { text: "Countdown begins: 3... 2... 1...", duration: 2000 },
      { text: "Liftoff! Earth falls away", duration: 2500 },
      { text: "The moon welcomes humanity", duration: 2000 },
      { text: "One giant leap achieved", duration: 2500 }
    ]
  },
  {
    level: 40,
    title: "Orbital Engineer",
    description: "Built humanity's first space station",
    emoji: "🛰️",
    items: ["Space Station", "Solar Panels", "Life Support", "Telescope Array"],
    environment: "Earth Orbit",
    color: "#0ea5e9",
    backgroundGradient: ["#0a1420", "#14273d", "#0d1a2e"],
    glowColor: "#38bdf8",
    particles: "satellites",
    humanImage: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80",
    storySteps: [
      { text: "A home among the stars", duration: 2000 },
      { text: "Modules connect in orbit", duration: 2500 },
      { text: "Life support activates", duration: 2000 },
      { text: "Humanity's first orbital city", duration: 2500 }
    ]
  },
  {
    level: 42,
    title: "Mars Colonist",
    description: "Pioneered the first settlement on the Red Planet",
    emoji: "🔴",
    items: ["Mars Habitat", "Rover", "Greenhouse Dome", "Mining Rig"],
    environment: "Martian Surface",
    color: "#dc2626",
    backgroundGradient: ["#1a0808", "#2d1010", "#1f0a0a"],
    glowColor: "#ef4444",
    particles: "mars-dust",
    humanImage: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&q=80",
    storySteps: [
      { text: "The red planet beckons", duration: 2000 },
      { text: "Landing on alien soil", duration: 2500 },
      { text: "First dome erected", duration: 2000 },
      { text: "Mars is now home", duration: 2500 }
    ]
  },
  {
    level: 44,
    title: "Interplanetary Pilot",
    description: "Navigate between worlds with ease",
    emoji: "🛸",
    items: ["Warp Drive Ship", "Navigation AI", "Shield Generator", "Hyperfuel"],
    environment: "Asteroid Belt",
    color: "#7c3aed",
    backgroundGradient: ["#0f0a1c", "#1f1438", "#150e28"],
    glowColor: "#a78bfa",
    particles: "asteroids",
    humanImage: "https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=800&q=80",
    storySteps: [
      { text: "Faster-than-light achieved", duration: 2000 },
      { text: "Planets pass in moments", duration: 2500 },
      { text: "The solar system shrinks", duration: 2000 },
      { text: "Master of cosmic highways", duration: 2500 }
    ]
  },
  {
    level: 46,
    title: "Galactic Merchant",
    description: "Trade routes spanning multiple star systems",
    emoji: "🌠",
    items: ["Trade Fleet", "Cargo Hold", "Universal Credits", "Alien Artifacts"],
    environment: "Space Port",
    color: "#f59e0b",
    backgroundGradient: ["#1a1008", "#2d2010", "#1f1509"],
    glowColor: "#fbbf24",
    particles: "stardust",
    humanImage: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&q=80",
    storySteps: [
      { text: "Markets span star systems", duration: 2000 },
      { text: "Alien races trade freely", duration: 2500 },
      { text: "Wealth beyond measure", duration: 2000 },
      { text: "Galactic commerce thrives", duration: 2500 }
    ]
  },
  {
    level: 48,
    title: "Planetary Governor",
    description: "Rule over entire worlds and civilizations",
    emoji: "🪐",
    items: ["Planet Colony", "Council Chamber", "Defense Grid", "Terraforming System"],
    environment: "Colony World",
    color: "#06b6d4",
    backgroundGradient: ["#0a1418", "#142830", "#0d1a20"],
    glowColor: "#22d3ee",
    particles: "planets",
    humanImage: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
    storySteps: [
      { text: "Entire worlds await leadership", duration: 2000 },
      { text: "Civilizations look to you", duration: 2500 },
      { text: "Justice and prosperity spread", duration: 2000 },
      { text: "Governor of planets", duration: 2500 }
    ]
  },
  {
    level: 50,
    title: "Galactic Commander",
    description: "Lead fleets across the galaxy",
    emoji: "⭐",
    items: ["War Fleet", "Command Center", "Plasma Weapons", "Battle Station"],
    environment: "Deep Space",
    color: "#8b5cf6",
    backgroundGradient: ["#0d0a1a", "#1a1435", "#120e24"],
    glowColor: "#c4b5fd",
    particles: "lasers",
    humanImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    storySteps: [
      { text: "Command of star fleets", duration: 2000 },
      { text: "Battles in the void", duration: 2500 },
      { text: "Victory echoes through space", duration: 2000 },
      { text: "Defender of the galaxy", duration: 2500 }
    ]
  },
  {
    level: 55,
    title: "Dimensional Explorer",
    description: "Discovered portals to parallel universes",
    emoji: "🌀",
    items: ["Portal Device", "Dimension Map", "Phase Shifter", "Reality Anchor"],
    environment: "Multiverse Rift",
    color: "#ec4899",
    backgroundGradient: ["#1a0814", "#2d1028", "#1f0a1a"],
    glowColor: "#f9a8d4",
    particles: "portals",
    humanImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    storySteps: [
      { text: "Reality tears open", duration: 2000 },
      { text: "Parallel worlds revealed", duration: 2500 },
      { text: "Infinite possibilities emerge", duration: 2000 },
      { text: "The multiverse awaits", duration: 2500 }
    ]
  },
  {
    level: 60,
    title: "Time Weaver",
    description: "Mastered the flow of time itself",
    emoji: "⏰",
    items: ["Time Device", "Temporal Map", "Paradox Resolver", "Chrono Crystal"],
    environment: "Time Stream",
    color: "#06b6d4",
    backgroundGradient: ["#0a1820", "#143040", "#0d2028"],
    glowColor: "#67e8f9",
    particles: "time-spirals",
    humanImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800&q=80",
    storySteps: [
      { text: "Time becomes malleable", duration: 2000 },
      { text: "Past and future merge", duration: 2500 },
      { text: "Causality bends to will", duration: 2000 },
      { text: "Master of the temporal", duration: 2500 }
    ]
  },
  {
    level: 65,
    title: "Reality Architect",
    description: "Bend and shape the fabric of reality",
    emoji: "🔮",
    items: ["Reality Engine", "Matter Manipulator", "Probability Calculator", "Universe Seed"],
    environment: "Reality Forge",
    color: "#a855f7",
    backgroundGradient: ["#14081a", "#281035", "#1a0a24"],
    glowColor: "#d8b4fe",
    particles: "reality-fractals",
    humanImage: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80",
    storySteps: [
      { text: "Reality itself becomes clay", duration: 2000 },
      { text: "Laws of physics rewritten", duration: 2500 },
      { text: "Worlds shaped by thought", duration: 2000 },
      { text: "Architect of existence", duration: 2500 }
    ]
  },
  {
    level: 70,
    title: "Cosmic Sage",
    description: "Achieved enlightenment across dimensions",
    emoji: "🧘",
    items: ["Astral Projection", "Cosmic Awareness", "Universal Knowledge", "Energy Body"],
    environment: "Astral Plane",
    color: "#10b981",
    backgroundGradient: ["#081a14", "#103528", "#0a241a"],
    glowColor: "#6ee7b7",
    particles: "energy-orbs",
    humanImage: "https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=800&q=80",
    storySteps: [
      { text: "Consciousness expands infinitely", duration: 2000 },
      { text: "All knowledge revealed", duration: 2500 },
      { text: "Enlightenment achieved", duration: 2000 },
      { text: "Sage of the cosmos", duration: 2500 }
    ]
  },
  {
    level: 80,
    title: "Universe Creator",
    description: "Gained the power to birth new universes",
    emoji: "🌌",
    items: ["Big Bang Generator", "Physics Designer", "Life Seeder", "Cosmic Forge"],
    environment: "Primordial Void",
    color: "#8b5cf6",
    backgroundGradient: ["#000000", "#0f0a1c", "#080514"],
    glowColor: "#c4b5fd",
    particles: "galaxies",
    humanImage: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
    storySteps: [
      { text: "The void awaits creation", duration: 2000 },
      { text: "Let there be light", duration: 2500 },
      { text: "A new universe is born", duration: 2000 },
      { text: "Creator of worlds", duration: 2500 }
    ]
  },
  {
    level: 90,
    title: "Omnipotent Being",
    description: "Transcended all limits and boundaries",
    emoji: "✨",
    items: ["Omniscience", "Omnipresence", "Infinite Power", "Eternal Existence"],
    environment: "Beyond Reality",
    color: "#fbbf24",
    backgroundGradient: ["#1a1008", "#fbbf24", "#1a1008"],
    glowColor: "#fde68a",
    particles: "divine-light",
    humanImage: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&q=80",
    storySteps: [
      { text: "All limitations dissolve", duration: 2000 },
      { text: "Omnipotence achieved", duration: 2500 },
      { text: "Beyond mortal comprehension", duration: 2000 },
      { text: "Infinite being", duration: 2500 }
    ]
  },
  {
    level: 100,
    title: "The Absolute",
    description: "Became one with everything and nothing",
    emoji: "🌟",
    items: ["All", "Nothing", "Everything", "Beyond Comprehension"],
    environment: "The Source",
    color: "#ffffff",
    backgroundGradient: ["#ffffff", "#000000", "#ffffff"],
    glowColor: "#ffffff",
    particles: "universe-birth",
    humanImage: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
    storySteps: [
      { text: "The journey completes", duration: 2000 },
      { text: "All and nothing unite", duration: 2500 },
      { text: "The absolute is reached", duration: 2000 },
      { text: "You are everything", duration: 2500 }
    ]
  },
];

export function getCharacterStage(level: number): CharacterStage {
  for (let i = CHARACTER_STAGES.length - 1; i >= 0; i--) {
    if (level >= CHARACTER_STAGES[i].level) {
      return CHARACTER_STAGES[i];
    }
  }
  return CHARACTER_STAGES[0];
}

export function getNextCharacterStage(level: number): CharacterStage | null {
  const currentStageIndex = CHARACTER_STAGES.findIndex(stage => 
    level >= stage.level && (CHARACTER_STAGES[CHARACTER_STAGES.findIndex(s => s === stage) + 1]?.level > level || !CHARACTER_STAGES[CHARACTER_STAGES.findIndex(s => s === stage) + 1])
  );
  
  if (currentStageIndex < CHARACTER_STAGES.length - 1) {
    return CHARACTER_STAGES[currentStageIndex + 1];
  }
  
  return null;
}

export function getUnlockedStages(level: number): CharacterStage[] {
  return CHARACTER_STAGES.filter(stage => level >= stage.level);
}

export function getNextUnlockedStage(level: number): CharacterStage | null {
  return CHARACTER_STAGES.find(stage => level < stage.level) || null;
}

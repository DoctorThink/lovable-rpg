import { Character, Location } from "../types/game";

// Initial characters
export const characters: Character[] = [
  {
    id: "sarah",
    name: "Sarah",
    mood: "happy",
    energy: 85,
    trust: 50,
    description: "A friendly gardener with a passion for flowers."
  },
  {
    id: "tom",
    name: "Tom",
    mood: "neutral",
    energy: 70,
    trust: 0,
    description: "A mysterious bookkeeper who knows many secrets."
  }
];

// Initial locations
export const locations: Location[] = [
  {
    id: "garden",
    name: "Garden",
    description: "A beautiful garden filled with colorful flowers and peaceful atmosphere.",
    characters: ["sarah"],
    connections: ["library", "marketplace", "temple"]
  },
  {
    id: "library",
    name: "Library",
    description: "A quiet library filled with ancient books and scrolls.",
    characters: ["tom"],
    connections: ["garden", "academy", "archives"]
  },
  {
    id: "marketplace",
    name: "Marketplace",
    description: "A bustling marketplace where traders from all realms gather.",
    characters: [],
    connections: ["garden", "tavern", "docks"]
  },
  {
    id: "temple",
    name: "Crystal Temple",
    description: "An ancient temple dedicated to the Crystal Crown's power.",
    characters: [],
    connections: ["garden", "sanctuary"]
  },
  {
    id: "academy",
    name: "Mage Academy",
    description: "A prestigious institution where magic is studied and practiced.",
    characters: [],
    connections: ["library", "observatory"]
  },
  {
    id: "archives",
    name: "Secret Archives",
    description: "Hidden chambers containing forbidden knowledge.",
    characters: [],
    connections: ["library"]
  },
  {
    id: "tavern",
    name: "Wanderer's Rest",
    description: "A cozy tavern where adventurers share tales and information.",
    characters: [],
    connections: ["marketplace", "inn"]
  },
  {
    id: "docks",
    name: "Mystic Docks",
    description: "A port where ships from magical realms dock.",
    characters: [],
    connections: ["marketplace"]
  },
  {
    id: "sanctuary",
    name: "Elder's Sanctuary",
    description: "A sacred place where the wise elders meditate.",
    characters: [],
    connections: ["temple"]
  },
  {
    id: "observatory",
    name: "Astral Observatory",
    description: "A tower for studying the magical alignment of stars.",
    characters: [],
    connections: ["academy"]
  },
  {
    id: "inn",
    name: "Traveler's Inn",
    description: "A comfortable inn where adventurers rest between quests.",
    characters: [],
    connections: ["tavern"]
  }
];

export const getCurrentLocation = (locationId: string): Location | undefined => {
  return locations.find(location => location.id === locationId);
};

export const getCharacter = (characterId: string): Character | undefined => {
  return characters.find(character => character.id === characterId);
};

export const getCharactersInLocation = (locationId: string): Character[] => {
  const location = getCurrentLocation(locationId);
  if (!location) return [];
  return characters.filter(char => location.characters.includes(char.id));
};
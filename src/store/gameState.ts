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
    connections: ["library"]
  },
  {
    id: "library",
    name: "Library",
    description: "A quiet library filled with ancient books and scrolls.",
    characters: ["tom"],
    connections: ["garden"]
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
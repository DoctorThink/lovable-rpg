import { GameCharacter } from "../types/relationships";

export const characters: GameCharacter[] = [
  {
    id: "sarah",
    name: "Sarah",
    mood: "happy",
    energy: 85,
    trust: 50,
    description: "A friendly gardener with a passion for flowers.",
    relationship: {
      id: "sarah_rel",
      level: 1,
      status: "friendly",
      progress: 25
    }
  },
  {
    id: "tom",
    name: "Tom",
    mood: "neutral",
    energy: 70,
    trust: 0,
    description: "A mysterious bookkeeper who knows many secrets.",
    relationship: {
      id: "tom_rel",
      level: 1,
      status: "neutral",
      progress: 0
    }
  }
];

export const getCharacterById = (id: string): GameCharacter | undefined => {
  return characters.find(char => char.id === id);
};
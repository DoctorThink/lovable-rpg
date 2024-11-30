export interface Relationship {
  id: string;
  level: number;
  status: "friendly" | "neutral" | "hostile";
  progress: number;
}

export interface GameCharacter {
  id: string;
  name: string;
  mood: "happy" | "sad" | "angry" | "neutral";
  energy: number;
  trust: number;
  description: string;
  relationship?: Relationship;
}
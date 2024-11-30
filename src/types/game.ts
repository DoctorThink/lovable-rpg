export type Mood = "happy" | "sad" | "angry" | "neutral";
export type Energy = number; // 0-100
export type Trust = number; // -100 to 100

export interface Character {
  id: string;
  name: string;
  mood: Mood;
  energy: Energy;
  trust: Trust;
  description: string;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  characters: string[]; // Character IDs present at this location
  connections: string[]; // Connected location IDs
}
export interface Message {
  type: "system" | "character" | "player";
  content: string;
  speaker?: string;
}
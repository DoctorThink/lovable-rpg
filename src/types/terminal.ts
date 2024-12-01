export type MessageType = "system" | "player" | "character" | "location";

export interface Message {
  type: MessageType;
  content: string;
  speaker?: string;
}
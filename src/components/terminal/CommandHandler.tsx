import { Message } from "../../types/terminal";
import { Location as GameLocation } from "../../types/game";
import { handleMoveCommand } from "./commands/moveCommand";
import { handleTalkCommand } from "./commands/talkCommand";
import { handleLoreCommand } from "./commands/loreCommand";
import { ToastFunction } from "./types";

export const handleCommand = async (
  command: string,
  currentLocation: GameLocation,
  addLocationToHistory: (location: GameLocation) => void,
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
  setCurrentLocation: React.Dispatch<React.SetStateAction<GameLocation>>,
  toast: ToastFunction
) => {
  const [cmd, ...args] = command.toLowerCase().trim().split(" ");
  
  switch (cmd) {
    case "/help":
      setMessages(prev => [
        ...prev,
        { type: "system", content: "Available commands:" },
        { type: "system", content: "/help - Show this help message" },
        { type: "system", content: "/talk [character] - Talk to a character" },
        { type: "system", content: "/move [location] - Move to a location" },
        { type: "system", content: "/lore [topic] - Learn about world lore" },
        { type: "system", content: "/clear - Clear the terminal" }
      ]);
      break;

    case "/clear":
      setMessages([{ type: "system", content: "Terminal cleared" }]);
      break;

    case "/move":
      await handleMoveCommand(
        args[0],
        currentLocation,
        addLocationToHistory,
        setMessages,
        setCurrentLocation,
        toast
      );
      break;

    case "/talk":
      await handleTalkCommand(
        args[0],
        setMessages,
        toast
      );
      break;

    case "/lore":
      await handleLoreCommand(
        args[0],
        setMessages,
        toast
      );
      break;

    default:
      setMessages(prev => [...prev, 
        { type: "system", content: "Unknown command. Type /help for available commands" }
      ]);
  }
};
import React, { useState, useRef, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { getCurrentLocation, locations } from "../store/gameState";
import { LocationDescription } from "./LocationDescription";
import { LoreIntroduction } from "./LoreIntroduction";
import { characters } from "../store/characters";
import { CommandInput } from "./terminal/CommandInput";
import { MessageList } from "./terminal/MessageList";
import { Message } from "../types/terminal";
import { getLoreByTopic } from "../store/lore";
import { Location as GameLocation } from "../types/game";

export const Terminal = () => {
  const [showLoreIntro, setShowLoreIntro] = useState(true);
  const [playerOrigin, setPlayerOrigin] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { type: "system", content: "Welcome to Lovable RPG v1.0.0" },
    { type: "system", content: "Type /help for available commands" }
  ]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [currentLocation, setCurrentLocation] = useState<GameLocation>(locations[0]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleLoreComplete = (origin: string) => {
    setPlayerOrigin(origin);
    setShowLoreIntro(false);
    // Only add the welcome message once
    setMessages(prev => [
      ...prev,
      { 
        type: "system", 
        content: `Welcome to Etheria, ${
          origin === 'prince' ? 'young royal' : 
          origin === 'sovereign' ? 'former ruler' :
          origin === 'merchant' ? 'skilled trader' :
          origin === 'humble' ? 'determined soul' :
          origin === 'adventurer' ? 'brave explorer' : 'chosen one'
        }. Your journey begins...`
      }
    ]);
  };

  const addLocationToHistory = (location: GameLocation) => {
    setMessages(prev => [
      ...prev,
      { type: "location", content: JSON.stringify(location) }
    ]);
  };

  const handleCommand = (command: string) => {
    const normalizedCommand = command.toLowerCase().trim();
    
    if (normalizedCommand === "/help") {
      setMessages(prev => [...prev, 
        { type: "system", content: "Available commands:" },
        { type: "system", content: "/help - Show this help message" },
        { type: "system", content: "/talk [character] - Talk to a character" },
        { type: "system", content: "/move [location] - Move to a location" },
        { type: "system", content: "/status - Check your status" },
        { type: "system", content: "/relationships - View your relationships" },
        { type: "system", content: "/inventory - Check your inventory" },
        { type: "system", content: "/quest - View current quests" },
        { type: "system", content: "/lore [topic] - Learn about world lore" },
        { type: "system", content: "/map - Show available locations" },
        { type: "system", content: "/skills - View your skills and abilities" },
        { type: "system", content: "/clear - Clear the terminal" }
      ]);
    } else if (normalizedCommand === "/clear") {
      setMessages([{ type: "system", content: "Terminal cleared" }]);
    } else if (normalizedCommand.startsWith("/move")) {
      const locationName = command.split(" ")[1]?.toLowerCase();
      const newLocation = locations.find(loc => loc.id.toLowerCase() === locationName);
      
      if (!newLocation) {
        toast({
          title: "Error",
          description: "Location not found. Available locations: " + locations.map(l => l.id).join(", "),
          variant: "destructive"
        });
        return;
      }

      if (!currentLocation.connections.includes(newLocation.id)) {
        toast({
          title: "Error",
          description: "You cannot move directly to that location.",
          variant: "destructive"
        });
        return;
      }

      // Add current location to history before changing
      addLocationToHistory(currentLocation);
      setCurrentLocation(newLocation);
      setMessages(prev => [...prev, 
        { type: "system", content: `You have moved to ${newLocation.name}` }
      ]);
    } else if (normalizedCommand.startsWith("/talk")) {
      const characterName = command.split(" ")[1]?.toLowerCase();
      const character = characters.find(char => char.name.toLowerCase() === characterName);
      
      if (!character) {
        toast({
          title: "Error",
          description: "Character not found.",
          variant: "destructive",
        });
        return;
      }
      setMessages(prev => [
        ...prev,
        { type: "character", content: `Talking to ${character.name}...`, speaker: character.name }
      ]);
    } else if (normalizedCommand === "/relationships") {
      setMessages(prev => [
        ...prev,
        { type: "system", content: "Your relationships:" },
        ...characters.map(char => ({
          type: "system" as const,
          content: `${char.name}: ${char.relationship?.status || "neutral"} (Level ${char.relationship?.level || 1})`
        }))
      ]);
    } else if (normalizedCommand === "/status") {
      setMessages(prev => [
        ...prev,
        { type: "system", content: "Current Status:" },
        { type: "system", content: `Location: ${currentLocation.name}` },
        { type: "system", content: `Origin: ${playerOrigin}` },
        { type: "system", content: `Level: 1` },
        { type: "system", content: `Health: 100/100` },
        { type: "system", content: `Mana: 50/50` },
        { type: "system", content: `Experience: 0/100` }
      ]);
    } else if (normalizedCommand === "/inventory") {
      setMessages(prev => [
        ...prev,
        { type: "system", content: "Inventory:" },
        { type: "system", content: "- Basic Adventurer's Pack" },
        { type: "system", content: "- Water Flask" },
        { type: "system", content: "- Trail Rations" }
      ]);
    } else if (normalizedCommand === "/quest") {
      setMessages(prev => [
        ...prev,
        { type: "system", content: "Active Quests:" },
        { type: "system", content: "- Find your place in Etheria (Main Quest)" },
        { type: "system", content: "- Explore the starting area" }
      ]);
    } else if (normalizedCommand.startsWith("/lore")) {
      const topic = command.split(" ")[1]?.toLowerCase();
      const loreInfo = getLoreByTopic(topic);
      if (loreInfo) {
        setMessages(prev => [...prev, { type: "system", content: loreInfo }]);
      } else {
        setMessages(prev => [
          ...prev,
          { type: "system", content: "Available lore topics:" },
          { type: "system", content: "- crystal (The Crystal Crown)" },
          { type: "system", content: "- shattering (The Great Shattering)" },
          { type: "system", content: "- magic (Magic System)" },
          { type: "system", content: "- factions (World Factions)" }
        ]);
      }
    } else if (normalizedCommand === "/map") {
      setMessages(prev => [
        ...prev,
        { type: "system", content: "Available Locations:" },
        ...locations.map(loc => ({
          type: "system" as const,
          content: `- ${loc.name}: ${loc.description}`
        }))
      ]);
    } else if (normalizedCommand === "/skills") {
      setMessages(prev => [
        ...prev,
        { type: "system", content: "Skills & Abilities:" },
        { type: "system", content: "Basic Skills:" },
        { type: "system", content: "- Survival (Level 1)" },
        { type: "system", content: "- Communication (Level 1)" },
        { type: "system", content: "- Navigation (Level 1)" }
      ]);
    } else {
      setMessages(prev => [...prev, 
        { type: "system", content: "Unknown command. Type /help for available commands" }
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add the command to message history
    setMessages(prev => [...prev, { type: "player", content: input }]);
    setCommandHistory(prev => [...prev, input]);
    setHistoryIndex(-1);
    handleCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  if (showLoreIntro) {
    return <LoreIntroduction onComplete={handleLoreComplete} />;
  }

  return (
    <div className="terminal-window min-h-screen bg-terminal-bg text-terminal-text font-mono p-4">
      <MessageList messages={messages} messagesEndRef={messagesEndRef} />
      <LocationDescription location={currentLocation} />
      
      <form onSubmit={handleSubmit} className="flex items-center">
        <CommandInput
          input={input}
          setInput={setInput}
          handleKeyDown={handleKeyDown}
        />
      </form>
    </div>
  );
};
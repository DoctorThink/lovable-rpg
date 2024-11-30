import React, { useState, useRef, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { getCurrentLocation, locations } from "../store/gameState";
import { LocationDescription } from "./LocationDescription";
import { LoreIntroduction } from "./LoreIntroduction";
import { characters, getCharacterById } from "../store/characters";
import { GameCharacter } from "../types/relationships";

interface Message {
  type: "system" | "character" | "player";
  content: string;
  speaker?: string;
}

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
  const [currentLocation, setCurrentLocation] = useState(locations[0]);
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
    setMessages(prev => [
      ...prev,
      { 
        type: "system", 
        content: `Welcome to Etheria, ${origin === 'prince' ? 'young royal' : 
          origin === 'sovereign' ? 'former ruler' :
          origin === 'merchant' ? 'skilled trader' :
          origin === 'humble' ? 'determined soul' :
          origin === 'adventurer' ? 'brave explorer' : 'chosen one'}. Your journey begins...`
      }
    ]);
  };

  if (showLoreIntro) {
    return <LoreIntroduction onComplete={handleLoreComplete} />;
  }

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
        { type: "system", content: `Origin: ${playerOrigin}` }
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

  return (
    <div className="terminal-window">
      <LocationDescription location={currentLocation} />
      
      <div className="space-y-2 mb-4">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`${
              msg.type === "system" ? "text-terminal-muted" :
              msg.type === "character" ? "text-terminal-accent" :
              "text-terminal-success"
            } animate-fade-in`}
          >
            {msg.type === "character" && <span className="text-terminal-warning">{msg.speaker}: </span>}
            {msg.type === "player" && <span className="text-terminal-text">&gt; </span>}
            <span className="typing-effect">{msg.content}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={handleSubmit} className="flex items-center">
        <span className="text-terminal-text">&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="command-input ml-2"
          autoFocus
          placeholder="Type a command..."
        />
      </form>
    </div>
  );
};
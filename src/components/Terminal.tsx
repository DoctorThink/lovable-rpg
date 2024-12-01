import React, { useState, useRef, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { locations } from "../store/gameState";
import { LocationDescription } from "./LocationDescription";
import { LoreIntroduction } from "./LoreIntroduction";
import { CommandInput } from "./terminal/CommandInput";
import { MessageList } from "./terminal/MessageList";
import { Message } from "../types/terminal";
import { Location as GameLocation } from "../types/game";
import { handleCommand } from "./terminal/CommandHandler";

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
    
    const welcomeMessage = `Welcome to Etheria, ${
      origin === 'prince' ? 'young royal' : 
      origin === 'sovereign' ? 'former ruler' :
      origin === 'merchant' ? 'skilled trader' :
      origin === 'humble' ? 'determined soul' :
      origin === 'adventurer' ? 'brave explorer' : 'chosen one'
    }. Your journey begins...`;

    // Only add the welcome message if it's not already present
    setMessages(prev => {
      if (prev.some(msg => msg.content === welcomeMessage)) {
        return prev;
      }
      return [...prev, { type: "system", content: welcomeMessage }];
    });
  };

  const addLocationToHistory = (location: GameLocation) => {
    setMessages(prev => [
      ...prev,
      { type: "location", content: JSON.stringify(location) }
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { type: "player", content: input }]);
    setCommandHistory(prev => [...prev, input]);
    setHistoryIndex(-1);
    
    handleCommand(
      input,
      currentLocation,
      addLocationToHistory,
      setMessages,
      setCurrentLocation,
      toast
    );
    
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
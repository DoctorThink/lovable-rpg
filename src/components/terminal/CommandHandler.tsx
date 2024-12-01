import { Message } from "../../types/terminal";
import { Location as GameLocation } from "../../types/game";
import { locations } from "../../store/gameState";
import { characters } from "../../store/characters";
import { getLoreByTopic } from "../../store/lore";
import { supabase } from "@/integrations/supabase/client";

type ToastFunction = (props: { title?: string; description?: string; variant?: "default" | "destructive" }) => void;

const generateAIResponse = async (
  input: string,
  context: any,
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
  toast: ToastFunction
) => {
  const apiKey = localStorage.getItem("gemini_api_key");
  if (!apiKey) {
    toast({
      title: "API Key Required",
      description: "Please set your Gemini API key in the settings",
      variant: "destructive"
    });
    return;
  }

  try {
    const response = await supabase.functions.invoke('generate-response', {
      body: { prompt: input, apiKey, context }
    });

    if (response.error) throw new Error(response.error.message);
    
    const aiResponse = response.data.candidates[0].content.parts[0].text;
    setMessages(prev => [...prev, { type: "system", content: aiResponse }]);
  } catch (error) {
    toast({
      title: "Error",
      description: "Failed to generate AI response",
      variant: "destructive"
    });
  }
};

export const handleCommand = (
  command: string,
  currentLocation: GameLocation,
  addLocationToHistory: (location: GameLocation) => void,
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
  setCurrentLocation: React.Dispatch<React.SetStateAction<GameLocation>>,
  toast: ToastFunction
) => {
  const normalizedCommand = command.toLowerCase().trim();
  
  if (normalizedCommand === "/help") {
    setMessages(prev => [
      ...prev,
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
        variant: "destructive"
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
      { type: "system", content: "Level: 1" },
      { type: "system", content: "Health: 100/100" },
      { type: "system", content: "Mana: 50/50" },
      { type: "system", content: "Experience: 0/100" }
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
  } else if (normalizedCommand.startsWith("/ai")) {
    const prompt = command.slice(4);
    if (!prompt) {
      setMessages(prev => [...prev, 
        { type: "system", content: "Please provide a message after /ai" }
      ]);
      return;
    }

    generateAIResponse(
      prompt,
      { location: currentLocation.name },
      setMessages,
      toast
    );
  } else {
    setMessages(prev => [...prev, 
      { type: "system", content: "Unknown command. Type /help for available commands" }
    ]);
  }
};

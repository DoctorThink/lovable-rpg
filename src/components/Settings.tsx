import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { Settings2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export const Settings = () => {
  const [apiKey, setApiKey] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const savedKey = localStorage.getItem("gemini_api_key");
    if (savedKey) {
      setApiKey(savedKey);
    }
  }, []);

  const handleSaveKey = () => {
    localStorage.setItem("gemini_api_key", apiKey);
    toast({
      title: "API Key Saved",
      description: "Your Gemini API key has been saved successfully."
    });
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon"
          className="fixed top-4 right-4 bg-terminal-bg hover:bg-terminal-bg/80"
        >
          <Settings2 className="h-5 w-5 text-terminal-text" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 bg-terminal-bg border border-terminal-text p-4">
        <h3 className="text-terminal-text mb-2 font-mono">Settings</h3>
        <div className="space-y-2">
          <Input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter Gemini API Key"
            className="bg-terminal-bg text-terminal-text border-terminal-text"
          />
          <Button 
            onClick={handleSaveKey}
            className="w-full bg-terminal-accent hover:bg-terminal-accent/80 text-white"
          >
            Save API Key
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};
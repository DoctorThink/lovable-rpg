import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";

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
    <div className="fixed top-4 right-4 bg-terminal-bg border border-terminal-text rounded-lg p-4 shadow-lg">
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
    </div>
  );
};
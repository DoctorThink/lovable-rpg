import { Message } from "../../../types/terminal";
import { characters } from "../../../store/characters";
import { supabase } from "@/integrations/supabase/client";
import { ToastFunction } from "../types";

export const handleTalkCommand = async (
  characterName: string,
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
  toast: ToastFunction
) => {
  const character = characters.find(char => char.name.toLowerCase() === characterName.toLowerCase());
  
  if (!character) {
    toast({
      title: "Error",
      description: "Character not found.",
      variant: "destructive"
    });
    return;
  }

  try {
    const response = await supabase.functions.invoke('process-talk-command', {
      body: { 
        characterName,
        characterInfo: character
      }
    });

    if (response.error) throw new Error(response.error.message);
    
    const { dialogue } = response.data;
    
    setMessages(prev => [
      ...prev,
      { type: "character", content: dialogue, speaker: character.name }
    ]);
  } catch (error) {
    toast({
      title: "Error",
      description: "Failed to process talk command",
      variant: "destructive"
    });
  }
};
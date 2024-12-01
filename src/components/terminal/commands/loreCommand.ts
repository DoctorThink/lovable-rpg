import { Message } from "../../../types/terminal";
import { getLoreByTopic } from "../../../store/lore";
import { supabase } from "@/integrations/supabase/client";
import { ToastFunction } from "../types";

export const handleLoreCommand = async (
  topic: string | undefined,
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
  toast: ToastFunction
) => {
  const loreInfo = getLoreByTopic(topic);

  try {
    const response = await supabase.functions.invoke('process-lore-command', {
      body: { 
        topic,
        existingLore: loreInfo
      }
    });

    if (response.error) throw new Error(response.error.message);
    
    const { enhancedLore, availableTopics } = response.data;
    
    if (enhancedLore) {
      setMessages(prev => [...prev, { type: "system", content: enhancedLore }]);
    } else {
      setMessages(prev => [
        ...prev,
        { type: "system", content: "Available lore topics:" },
        ...availableTopics.map((topic: string) => ({
          type: "system" as const,
          content: `- ${topic}`
        }))
      ]);
    }
  } catch (error) {
    toast({
      title: "Error",
      description: "Failed to process lore command",
      variant: "destructive"
    });
  }
};
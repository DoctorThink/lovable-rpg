import { Location as GameLocation } from "../../../types/game";
import { Message } from "../../../types/terminal";
import { locations } from "../../../store/gameState";
import { supabase } from "@/integrations/supabase/client";
import { ToastFunction } from "../types";

export const handleMoveCommand = async (
  locationName: string,
  currentLocation: GameLocation,
  addLocationToHistory: (location: GameLocation) => void,
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
  setCurrentLocation: React.Dispatch<React.SetStateAction<GameLocation>>,
  toast: ToastFunction
) => {
  const newLocation = locations.find(loc => loc.id.toLowerCase() === locationName.toLowerCase());
  
  if (!newLocation) {
    toast({
      title: "Error",
      description: "Location not found. Available locations: " + locations.map(l => l.id).join(", "),
      variant: "destructive"
    });
    return;
  }

  try {
    const response = await supabase.functions.invoke('process-move-command', {
      body: { 
        currentLocation: currentLocation.id,
        targetLocation: locationName,
        availableConnections: currentLocation.connections
      }
    });

    if (response.error) throw new Error(response.error.message);
    
    const { canMove, reason } = response.data;
    
    if (!canMove) {
      toast({
        title: "Cannot Move",
        description: reason,
        variant: "destructive"
      });
      return;
    }

    addLocationToHistory(currentLocation);
    setCurrentLocation(newLocation);
    setMessages(prev => [...prev, 
      { type: "system", content: `You have moved to ${newLocation.name}` }
    ]);
  } catch (error) {
    toast({
      title: "Error",
      description: "Failed to process movement command",
      variant: "destructive"
    });
  }
};
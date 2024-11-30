import React from "react";
import { GameCharacter } from "../types/relationships";
import { motion } from "framer-motion";

interface CharacterStatusProps {
  character: GameCharacter;
}

export const CharacterStatus: React.FC<CharacterStatusProps> = ({ character }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 p-4 border border-terminal-text/30 rounded-lg bg-terminal-bg/30 backdrop-blur-sm hover:border-terminal-accent/50 transition-colors duration-300"
    >
      <h3 className="text-xl text-terminal-accent font-bold mb-3 flex items-center">
        <span className="mr-2">{character.name}</span>
        <div className={`w-2 h-2 rounded-full ${
          character.mood === 'happy' ? 'bg-terminal-success' :
          character.mood === 'neutral' ? 'bg-terminal-warning' :
          'bg-terminal-error'
        }`} />
      </h3>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-terminal-text">Mood:</span>
          <span className="text-terminal-warning font-medium">{character.mood}</span>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-terminal-text">Energy:</span>
            <span className="text-terminal-success">{character.energy}%</span>
          </div>
          <div className="w-full bg-terminal-bg/50 h-2 rounded-full">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${character.energy}%` }}
              transition={{ duration: 0.5 }}
              className="bg-terminal-success h-full rounded-full"
            />
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-terminal-text">Trust:</span>
            <span className={character.trust >= 0 ? "text-terminal-success" : "text-terminal-error"}>
              {character.trust}
            </span>
          </div>
          <div className="w-full bg-terminal-bg/50 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.abs(character.trust)}%` }}
              transition={{ duration: 0.5 }}
              className={`h-full rounded-full ${
                character.trust >= 0 ? "bg-terminal-success" : "bg-terminal-error"
              }`}
            />
          </div>
        </div>

        {character.relationship && (
          <div className="mt-4 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-terminal-text">Relationship:</span>
              <span className="text-terminal-accent">{character.relationship.status}</span>
            </div>
            <div className="w-full bg-terminal-muted/30 h-2 rounded-full">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${character.relationship.progress}%` }}
                transition={{ duration: 0.5 }}
                className="bg-terminal-accent h-full rounded-full"
              />
            </div>
          </div>
        )}
      </div>
      
      <p className="text-terminal-muted text-sm mt-4 italic">
        {character.description}
      </p>
    </motion.div>
  );
};
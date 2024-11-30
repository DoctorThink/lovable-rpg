import React from "react";
import { GameCharacter } from "../types/relationships";

interface CharacterStatusProps {
  character: GameCharacter;
}

export const CharacterStatus: React.FC<CharacterStatusProps> = ({ character }) => {
  return (
    <div className="mb-4 p-2 border border-terminal-text rounded-md animate-fade-in">
      <h3 className="text-terminal-accent font-bold">{character.name}</h3>
      <div className="text-sm">
        <p>Mood: <span className="text-terminal-warning">{character.mood}</span></p>
        <p>Energy: <span className="text-terminal-success">{character.energy}%</span></p>
        <p>Trust: <span className={character.trust >= 0 ? "text-terminal-success" : "text-terminal-error"}>
          {character.trust}
        </span></p>
        {character.relationship && (
          <div className="mt-2">
            <p>Relationship: <span className="text-terminal-accent">{character.relationship.status}</span></p>
            <div className="w-full bg-terminal-muted h-2 rounded-full mt-1">
              <div 
                className="bg-terminal-accent h-full rounded-full transition-all duration-300"
                style={{ width: `${character.relationship.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
      <p className="text-terminal-muted text-sm mt-2">{character.description}</p>
    </div>
  );
};
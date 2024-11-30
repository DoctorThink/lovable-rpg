import React from "react";
import { Character } from "../types/game";

interface CharacterStatusProps {
  character: Character;
}

export const CharacterStatus: React.FC<CharacterStatusProps> = ({ character }) => {
  return (
    <div className="mb-4 p-2 border border-terminal-text rounded-md">
      <h3 className="text-terminal-accent font-bold">{character.name}</h3>
      <div className="text-sm">
        <p>Mood: <span className="text-terminal-warning">{character.mood}</span></p>
        <p>Energy: <span className="text-terminal-success">{character.energy}%</span></p>
        <p>Trust: <span className={character.trust >= 0 ? "text-terminal-success" : "text-terminal-error"}>
          {character.trust}
        </span></p>
      </div>
      <p className="text-terminal-muted text-sm mt-2">{character.description}</p>
    </div>
  );
};
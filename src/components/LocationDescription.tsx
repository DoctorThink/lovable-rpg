import React from "react";
import { Location, Character } from "../types/game";
import { CharacterStatus } from "./CharacterStatus";
import { getCharactersInLocation } from "../store/gameState";

interface LocationDescriptionProps {
  location: Location;
  isPrevious?: boolean;
}

export const LocationDescription: React.FC<LocationDescriptionProps> = ({ location, isPrevious = false }) => {
  const charactersHere = getCharactersInLocation(location.id);

  return (
    <div className={`mb-6 p-4 bg-terminal-bg/50 rounded-lg ${isPrevious ? 'opacity-60' : ''}`}>
      <h2 className="text-xl text-terminal-accent mb-2">{location.name}</h2>
      <p className="text-terminal-text mb-4">{location.description}</p>
      
      <div className="mb-4">
        <h3 className="text-terminal-warning mb-2">Connected Locations:</h3>
        <ul className="list-disc list-inside text-terminal-muted">
          {location.connections.map(loc => (
            <li key={loc} className="ml-2">{loc}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-terminal-warning mb-2">Characters Present:</h3>
        <div className="space-y-2">
          {charactersHere.map(character => (
            <CharacterStatus key={character.id} character={character} />
          ))}
        </div>
      </div>
    </div>
  );
};
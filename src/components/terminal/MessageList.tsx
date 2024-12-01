import React from "react";
import { Message } from "../../types/terminal";
import { Location as GameLocation } from "../../types/game";
import { LocationDescription } from "../LocationDescription";

interface MessageListProps {
  messages: Message[];
  messagesEndRef: React.RefObject<HTMLDivElement>;
}

export const MessageList = ({ messages, messagesEndRef }: MessageListProps) => {
  return (
    <div className="space-y-2 mb-4 overflow-hidden">
      {messages.map((msg, idx) => {
        if (msg.type === "location") {
          // Parse the location data and render it as a previous location
          const locationData: GameLocation = JSON.parse(msg.content);
          return (
            <div key={idx} className="opacity-75">
              <LocationDescription location={locationData} isPrevious={true} />
            </div>
          );
        }
        
        return (
          <div 
            key={idx} 
            className={`
              ${msg.type === "system" ? "text-terminal-muted" :
                msg.type === "character" ? "text-terminal-accent" :
                "text-terminal-success"
              } 
              opacity-0 animate-[fadeIn_0.3s_ease-in_forwards]
              ${idx === messages.length - 1 ? "animate-typing" : ""}
            `}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {msg.type === "character" && (
              <span className="text-terminal-warning">{msg.speaker}: </span>
            )}
            {msg.type === "player" && (
              <span className="text-terminal-text">&gt; </span>
            )}
            <span className={`${idx === messages.length - 1 ? "typing-effect" : ""}`}>
              {msg.content}
            </span>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
};
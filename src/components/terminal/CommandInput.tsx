import React from "react";

interface CommandInputProps {
  input: string;
  setInput: (value: string) => void;
  handleKeyDown: (e: React.KeyboardEvent) => void;
}

export const CommandInput = ({ input, setInput, handleKeyDown }: CommandInputProps) => {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-terminal-accent animate-pulse">&gt;</span>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        className="command-input ml-2 bg-transparent border-none outline-none w-full text-terminal-text font-mono"
        autoFocus
        placeholder="Type a command..."
      />
    </div>
  );
};
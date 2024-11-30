import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { getRandomLore } from "../store/lore";

interface LoreStep {
  title: string;
  content: string;
  mood: string;
}

const originChoices = [
  { 
    id: "prince", 
    title: "Royal Blood (Prince/Princess)", 
    description: "Born into nobility but seeking true purpose",
    specialAbility: "Noble Presence: Higher starting reputation with NPCs"
  },
  { 
    id: "sovereign", 
    title: "Sovereign (King/Queen)", 
    description: "A former ruler seeking redemption",
    specialAbility: "Command Aura: Can influence certain dialogue choices"
  },
  { 
    id: "merchant", 
    title: "Merchant Soul", 
    description: "A skilled trader with business acumen",
    specialAbility: "Haggler: Better prices at shops and markets"
  },
  { 
    id: "humble", 
    title: "Humble Origins", 
    description: "Started from nothing, but with strong determination",
    specialAbility: "Resourceful: Can find useful items more easily"
  },
  { 
    id: "adventurer", 
    title: "Adventurer Spirit", 
    description: "Born to explore and discover",
    specialAbility: "Wayfarer: Reveals hidden paths between locations"
  }
];

export const LoreIntroduction = ({ onComplete }: { onComplete: (origin: string) => void }) => {
  const [currentLore, setCurrentLore] = useState<LoreStep | null>(null);
  const [showOriginChoice, setShowOriginChoice] = useState(false);
  const [selectedOrigin, setSelectedOrigin] = useState<string | null>(null);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!showOriginChoice) {
      const newLore = getRandomLore("intro");
      if (newLore) setCurrentLore(newLore);
      setTypedText("");
      setIsTyping(true);
    }
  }, [showOriginChoice]);

  useEffect(() => {
    if (currentLore && !showOriginChoice) {
      let currentText = "";
      const textToType = currentLore.content;
      let currentIndex = 0;

      const typingInterval = setInterval(() => {
        if (currentIndex < textToType.length) {
          currentText += textToType[currentIndex];
          setTypedText(currentText);
          currentIndex++;
        } else {
          setIsTyping(false);
          clearInterval(typingInterval);
        }
      }, 30);

      return () => clearInterval(typingInterval);
    }
  }, [currentLore, showOriginChoice]);

  const handleNext = () => {
    if (!showOriginChoice) {
      setShowOriginChoice(true);
    }
  };

  const handleOriginChoice = (originId: string) => {
    setSelectedOrigin(originId);
    setTimeout(() => onComplete(originId), 1000);
  };

  return (
    <div className="min-h-screen bg-terminal-bg text-terminal-text p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-terminal-bg via-terminal-bg to-black">
      <AnimatePresence mode="wait">
        {!showOriginChoice ? (
          <motion.div
            key="lore"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <h2 className="text-4xl font-bold text-terminal-accent mb-8 text-center tracking-wider">
              {currentLore?.title}
            </h2>
            <div className="bg-terminal-bg/30 p-8 rounded-lg border border-terminal-accent/20 shadow-lg backdrop-blur-sm">
              <p className="text-lg leading-relaxed">{typedText}</p>
            </div>
            <div className="flex justify-end mt-8">
              <Button
                onClick={handleNext}
                disabled={isTyping}
                className="bg-terminal-accent hover:bg-terminal-accent/80 transition-colors text-black font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-terminal-accent/20 hover:scale-105 transform duration-200"
              >
                Choose Your Origin
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="origins"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-terminal-accent mb-12 text-center tracking-wider">
              Choose Your Origin
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {originChoices.map((origin, index) => (
                <motion.div
                  key={origin.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    relative overflow-hidden rounded-lg p-6 cursor-pointer
                    transform transition-all duration-300 hover:scale-105
                    ${selectedOrigin === origin.id ? 'border-2 border-terminal-accent' : 'border border-terminal-text/30'}
                    bg-gradient-to-br from-terminal-bg/90 to-terminal-bg/40
                    hover:shadow-lg hover:shadow-terminal-accent/20
                  `}
                  onClick={() => handleOriginChoice(origin.id)}
                >
                  <div className="relative z-10">
                    <h3 className="text-2xl text-terminal-warning mb-3 font-bold">{origin.title}</h3>
                    <p className="text-terminal-text mb-4">{origin.description}</p>
                    <div className="mt-4 p-3 bg-terminal-bg/30 rounded-md">
                      <p className="text-terminal-accent text-sm">
                        <span className="font-bold">Special Ability:</span> {origin.specialAbility}
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-terminal-accent/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
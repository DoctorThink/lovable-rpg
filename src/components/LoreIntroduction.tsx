import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface LoreStep {
  title: string;
  content: string;
}

const loreSteps: LoreStep[] = [
  {
    title: "Welcome to Etheria",
    content: "In the mystical realm of Etheria, magic and technology coexist in a delicate balance. The land was once unified under the ancient Crystal Crown..."
  },
  {
    title: "The Shattering",
    content: "A catastrophic event known as the 'Shattering' split the Crystal Crown's power into fragments, scattering them across different regions..."
  },
  {
    title: "Your Journey Begins",
    content: "You are a soul from Earth, chosen by the Crystal Resonance - a mysterious force that selects individuals from other worlds to help restore balance to Etheria..."
  }
];

const originChoices = [
  { id: "prince", title: "Royal Blood (Prince/Princess)", description: "Born into nobility but seeking true purpose" },
  { id: "sovereign", title: "Sovereign (King/Queen)", description: "A former ruler seeking redemption" },
  { id: "merchant", title: "Merchant Soul", description: "A skilled trader with business acumen" },
  { id: "humble", title: "Humble Origins", description: "Started from nothing, but with strong determination" },
  { id: "adventurer", title: "Adventurer Spirit", description: "Born to explore and discover" },
  { id: "custom", title: "Custom Path", description: "Create your own background story" }
];

export const LoreIntroduction = ({ onComplete }: { onComplete: (origin: string) => void }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showOriginChoice, setShowOriginChoice] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!showOriginChoice) {
      let currentText = "";
      const textToType = loreSteps[currentStep].content;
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
  }, [currentStep, showOriginChoice]);

  const handleNext = () => {
    if (currentStep < loreSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
      setIsTyping(true);
      setTypedText("");
    } else {
      setShowOriginChoice(true);
    }
  };

  const handleOriginChoice = (originId: string) => {
    onComplete(originId);
  };

  return (
    <div className="min-h-screen bg-terminal-bg text-terminal-text p-8">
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
            <h2 className="text-3xl text-terminal-accent mb-4">{loreSteps[currentStep].title}</h2>
            <p className="text-lg leading-relaxed">{typedText}</p>
            <div className="flex justify-end mt-8">
              <Button
                onClick={handleNext}
                disabled={isTyping}
                className="bg-terminal-accent hover:bg-terminal-accent/80 transition-colors"
              >
                {currentStep === loreSteps.length - 1 ? "Choose Your Origin" : "Continue"}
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
            <h2 className="text-3xl text-terminal-accent mb-8">Choose Your Origin</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {originChoices.map((origin, index) => (
                <motion.div
                  key={origin.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-terminal-text rounded-lg p-6 hover:border-terminal-accent cursor-pointer transition-colors"
                  onClick={() => handleOriginChoice(origin.id)}
                >
                  <h3 className="text-xl text-terminal-warning mb-2">{origin.title}</h3>
                  <p className="text-terminal-muted">{origin.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
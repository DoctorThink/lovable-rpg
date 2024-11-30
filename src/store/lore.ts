interface LoreEntry {
  title: string;
  content: string;
  mood: "mysterious" | "dramatic" | "peaceful" | "dark";
}

const lorePools: Record<string, LoreEntry[]> = {
  intro: [
    {
      title: "The Age of Crystal Light",
      content: "In an era when the Crystal Crown's light bathed Etheria in harmony, magic flowed freely through the realm. The ancient artifacts resonated with power, and the people lived in prosperity...",
      mood: "peaceful"
    },
    {
      title: "The Darkened Throne",
      content: "Before the Shattering, Etheria's throne room held the Crystal Crown - a beacon of hope and power. But shadows crept in through forgotten passages, and whispers of betrayal echoed through gilded halls...",
      mood: "dark"
    },
    {
      title: "Echoes of the Past",
      content: "The Crystal Crown's creation was no accident. The First Mages, in their wisdom, forged it from starlight and ancient magic. But with great power came great responsibility, and perhaps, great hubris...",
      mood: "mysterious"
    }
  ],
  crystal: [
    {
      title: "The Crown's Legacy",
      content: "The Crystal Crown was more than just a symbol - it was the heart of Etheria's magic. Its fragments still pulse with power, each shard containing a piece of the realm's destiny...",
      mood: "dramatic"
    }
  ],
  shattering: [
    {
      title: "The Day of Fracture",
      content: "When the Crystal Crown shattered, reality itself seemed to crack. The sky blazed with magical energy, and the very foundations of Etheria trembled...",
      mood: "dramatic"
    }
  ]
};

export const getRandomLore = (category: string): LoreEntry | null => {
  const pool = lorePools[category];
  if (!pool || pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
};

export const getLoreByTopic = (topic?: string): string | null => {
  if (!topic) return null;
  const pool = lorePools[topic];
  if (!pool || pool.length === 0) return null;
  return pool[0].content;
};
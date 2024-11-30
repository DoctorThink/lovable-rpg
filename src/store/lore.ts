const loreDatabase = {
  crystal: `The Crystal Crown was once the symbol of unity in Etheria. This ancient artifact channeled the realm's magical energies, maintaining balance between the different forms of magic. Its creation dates back to the First Age, when the founding mages discovered how to harness the natural energies of the world.`,
  
  shattering: `The Great Shattering was a catastrophic event that occurred 100 years ago. During a ritual gone wrong, the Crystal Crown shattered into numerous fragments, each containing a portion of its original power. This event reshaped the political and magical landscape of Etheria, leading to the current fragmented state of the realm.`,
  
  magic: `Magic in Etheria flows through everything, manifesting in five primary forms: Elemental (control over natural forces), Spiritual (communion with otherworldly entities), Artifice (enchantment of objects), Life (healing and growth), and Shadow (manipulation of darkness and void). The Shattering disrupted the natural flow of these magical energies.`,
  
  factions: `Several major factions vie for power in Etheria:
  - The Crystal Seekers: Scholars dedicated to finding and studying Crown fragments
  - The Harmony Circle: Peacekeepers trying to maintain balance
  - The Shadow Conclave: Mysterious group seeking to harness dark magic
  - The Nature's Covenant: Protectors of the natural order
  - The Tech Artificers: Innovators combining magic with technology`
};

export const getLoreByTopic = (topic?: string): string | null => {
  if (!topic) return null;
  return loreDatabase[topic as keyof typeof loreDatabase] || null;
};
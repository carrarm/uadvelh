export interface BackpackItem {
  name: string;
  description: string;
  owned: number;
  key: string;
  image?: string;
}

export const ITEM_IMAGES = [
  "default",
  "potion-red",
  "potion-green",
  "potion-blue",
  "bread",
  "herbs",
  "gold-key",
  "rope",
  "book",
  "scroll",
  "lantern",
  "compass",
  "gem",
  "crystal",
  "silver-bar",
  "purse",
  "coin",
  "cloak",
  "ring",
  "pendant",
  "knife",
];

export type ImageType = "potion" | "key" | "gem" | "food" | "light" | "jewelry";

export interface BackpackItem {
  name: string;
  description: string;
  owned: number;
  key: string;
  image?: ImageType;
}

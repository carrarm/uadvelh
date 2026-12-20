import { BackpackItem } from "@core/data/items/item.model";
import { generateKey } from "@core/utils/storage.utils";

export const BOOK_1_ITEMS: BackpackItem[] = (
  [
    {
      name: "Potion de Laumspur",
      description: "+3 END par dose",
      owned: 0,
      image: "potion",
    },
    {
      name: "Potion de soin",
      description: "+4 END par dose",
      owned: 0,
      image: "potion",
    },
    {
      name: "Ration",
      description: "Consommer en fin de paragraphe (-3 END sinon)",
      owned: 1,
      image: "food",
    },
  ] as const
).map((item, idx) => ({ ...item, key: generateKey(idx) }));

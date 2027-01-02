export interface ListItem<B> {
  key: string;
  name: string;
  description?: string;
  image?: string;
  baseItem: B;
}

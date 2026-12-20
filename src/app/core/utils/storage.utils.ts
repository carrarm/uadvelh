export function getFromStorage<T>(key: string, defaultValue: T): T {
  const stored = localStorage.getItem(key);
  const parsedItem = stored ? JSON.parse(stored) : {};
  return { ...defaultValue, ...parsedItem };
}

export function generateKey(suffix?: string | number): string {
  return `${Date.now()}${suffix ?? ""}`;
}

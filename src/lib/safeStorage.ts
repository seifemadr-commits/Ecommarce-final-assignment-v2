// localStorage only exists in the browser. This wrapper returns safe defaults on the server.
const hasWindow = () => typeof window !== "undefined";

export const safeStorage = {
  getItem: (key: string): string | null => (hasWindow() ? window.localStorage.getItem(key) : null),
  setItem: (key: string, value: string): void => {
    if (hasWindow()) window.localStorage.setItem(key, value);
  },
  removeItem: (key: string): void => {
    if (hasWindow()) window.localStorage.removeItem(key);
  },
};

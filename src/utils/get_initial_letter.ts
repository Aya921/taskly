export const getInitialLetter = (name?: string | null) => {
  if (!name) return "";
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0].charAt(0).toUpperCase();
  return words.at(0)![0].toUpperCase() + words.at(-1)![0].toUpperCase();
};

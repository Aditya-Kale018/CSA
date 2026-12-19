export function getInitials(fullName: string): string {
  const honorifics = new Set(["prof.", "prof", "dr.", "dr", "mr.", "mr", "ms.", "ms"]);
  const tokens = fullName
    .trim()
    .split(/\s+/)
    .filter((token) => !honorifics.has(token.toLowerCase()) && !token.includes("("));
  if (tokens.length === 0) return "CS";
  if (tokens.length === 1) return tokens[0].slice(0, 2).toUpperCase();
  return `${tokens[0][0]}${tokens[tokens.length - 1][0]}`.toUpperCase();
}

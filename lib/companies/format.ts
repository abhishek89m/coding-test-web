export function truncateDescription(description: string, maxLength = 84): string {
  const normalizedDescription = description.replace(/\s+/g, " ").trim();

  if (normalizedDescription.length <= maxLength) {
    return normalizedDescription;
  }

  return `${normalizedDescription.slice(0, maxLength - 1).trimEnd()}...`;
}

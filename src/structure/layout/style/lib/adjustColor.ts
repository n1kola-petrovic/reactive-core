export function adjustColor({
  hexColor,
  shadeFactor = 1,
  tintFactor = 0,
}: {
  hexColor: string;
  shadeFactor?: number;
  tintFactor?: number;
}): string {
  // Remove the hash character if present
  hexColor = hexColor.replace(/^#/, "");

  // Parse the hex color to RGB
  const bigint = parseInt(hexColor, 16);
  let r = (bigint >> 16) & 255;
  let g = (bigint >> 8) & 255;
  let b = bigint & 255;
  //const shadeFactor = 1; Set to 1 to disable
  //const tintFactor = 0; Set to 0 to disable
  r = Math.min(255, Math.floor(r + (255 - r) * tintFactor));
  g = Math.min(255, Math.floor(g + (255 - g) * tintFactor));
  b = Math.min(255, Math.floor(b + (255 - b) * tintFactor));

  // Adjust shade
  r = Math.max(0, Math.floor(r * shadeFactor));
  g = Math.max(0, Math.floor(g * shadeFactor));
  b = Math.max(0, Math.floor(b * shadeFactor));

  // Ensure the values are within the valid range (0-255)
  r = Math.min(255, Math.max(0, r));
  g = Math.min(255, Math.max(0, g));
  b = Math.min(255, Math.max(0, b));

  // Convert the adjusted RGB values to hex
  const adjustedHex = ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");

  // Add the hash character and return the adjusted hex color
  return `#${adjustedHex}`;
}

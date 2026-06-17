export function splitLines(text = '') {
  return text.split('|').map((item) => item.trim()).filter(Boolean);
}
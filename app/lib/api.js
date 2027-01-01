export async function readJsonSafe(response) {
  if (!response?.ok) return null;

  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to parse JSON response:", error.message);
    return null;
  }
}

export async function fetchJsonSafe(url, options = {}) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      console.error(`Failed to fetch ${url}: ${response.statusText || response.status}`);
      return null;
    }

    return readJsonSafe(response);
  } catch (error) {
    console.error(`Failed to fetch ${url}:`, error.message);
    return null;
  }
}

export function toHttpsImageUrl(value) {
  if (!value || typeof value !== "string") return null;
  if (value.startsWith("https://")) return value;
  if (value.startsWith("http://")) return `https://${value.slice(7)}`;
  if (value.startsWith("//")) return `https:${value}`;
  return null;
}

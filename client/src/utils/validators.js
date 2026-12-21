// Returns true only for http:// or https:// links.
// Used by JobForm (to validate input) and ViewApplication (to decide
// whether a saved URL is safe to show as a clickable link).
export const isValidHttpUrl = (value) => {
  if (typeof value !== 'string') return false;

  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    // new URL() throws an error when the text is not a valid URL
    return false;
  }
};
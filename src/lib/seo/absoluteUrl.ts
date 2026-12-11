/** Absolute https URL for an image: full URLs (e.g. Guesty) pass through, site paths get the domain. */
export function absoluteUrl(pathOrUrl: string, origin = "https://www.acehost.ca"): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return `${origin}${encodeURI(pathOrUrl)}`;
}

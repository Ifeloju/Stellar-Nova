/**
 * Deep linking utility functions for URL scheme parsing
 */

/**
 * Parse a deep link URL and extract the route path
 * Supports multiple URL schemes:
 * - novapay://join/ABC123
 * - https://novapay.app/join/ABC123
 * - https://app.novapay.app/join/ABC123
 */
export function parseDeepLinkUrl(url: string): string | null {
  try {
    // Remove trailing slashes
    url = url.replace(/\/+$/, '');

    // Handle custom scheme (novapay://)
    if (url.startsWith('novapay://')) {
      const path = url.replace('novapay://', '');
      return `/${path}`;
    }

    // Handle HTTPS URLs (universal/app links)
    if (url.startsWith('https://')) {
      const urlObj = new URL(url);

      // Check if it's our domain
      if (
        urlObj.hostname === 'novapay.app' ||
        urlObj.hostname === 'app.novapay.app' ||
        urlObj.hostname.endsWith('.novapay.app')
      ) {
        // Extract pathname (e.g., /join/ABC123)
        return urlObj.pathname + urlObj.search;
      }
    }

    return null;
  } catch {
    return null;
  }
}

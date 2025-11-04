/**
 * Utility functions for UploadThing URL handling
 */

export function isValidUploadThingUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname === 'utfs.io' || urlObj.hostname === 'uploadthing.com';
  } catch {
    return false;
  }
}

export function getUploadThingUrl(fileKey: string): string {
  // UploadThing URLs follow this pattern: https://utfs.io/f/{fileKey}
  return `https://utfs.io/f/${fileKey}`;
}

export function extractFileKeyFromUrl(url: string): string | null {
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === 'utfs.io') {
      // Extract file key from path like /f/{fileKey}
      const pathParts = urlObj.pathname.split('/');
      return pathParts[pathParts.length - 1];
    }
    return null;
  } catch {
    return null;
  }
}

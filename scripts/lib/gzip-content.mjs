import { gunzipSync, gzipSync } from 'node:zlib'

/** Gzip as published: zlib names the platform in byte 9, so write Linux's (3) on every machine. */
export const gzipPublished = (text) => {
  const bytes = gzipSync(text, { level: 9, mtime: 0 })
  bytes[9] = 3
  return bytes
}

// Compression levels, zlib versions and platform header bytes may differ.
// Accept only byte-identical decompressed content, including ordering/newlines.
export function gzipContentMatches (bytes, expected) {
  try { return gunzipSync(bytes).equals(Buffer.from(expected)) } catch { return false }
}

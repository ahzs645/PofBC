/** A printed title or heading with the site's curly apostrophe, as the rest of the page sets it. */
export const titleOf = (text) => text.replace(/'/g, '’').replace(/\s+/g, ' ').trim()

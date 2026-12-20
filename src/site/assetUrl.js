/** The address of a file under `public/`, at whatever base path the site is served from. */
export const assetUrl = (file) => `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`

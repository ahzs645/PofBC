// Saves a file to the visitor's computer. One implementation, brandkit's: a hand-written version
// tends to revoke the object URL too early, which cancels the download in Safari.
export { download as downloadBlob } from '../../vendor/brandkit/src/export/render.js'

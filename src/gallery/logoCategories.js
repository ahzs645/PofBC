// The logo directories kept in views of their own, as categories of All logos (logoIndex.js). Kept
// apart from their data so the gallery's category menu can name them without loading any of it.
import { SIBLING_DIRECTORIES } from './siblingDirectories.js'

export const DEPARTMENTS_CATEGORY = 'departments'
export const DIRECTORY_CATEGORIES = [
  ...SIBLING_DIRECTORIES.map(({ id, label }) => ({ value: id, label })),
  { value: DEPARTMENTS_CATEGORY, label: 'Departmental logos' }
]
export const isDirectoryCategory = (value) => DIRECTORY_CATEGORIES.some((category) => category.value === value)

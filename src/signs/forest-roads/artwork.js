import { lazy } from 'react'
import { forestSigns } from './signs.js'

const model = lazy(() => import('./ForestModel.jsx'))
const drawings = import.meta.glob('./*.svg', { query: '?raw', import: 'default' })
const urls = import.meta.glob('./*.svg', { query: '?url', import: 'default', eager: true })
const byId = fn => Object.fromEntries(Object.keys(forestSigns).map(id => [id, fn(id, './' + id + '.svg')]))
export const forestThumbs = byId((id, path) => urls[path])
export const forestLoaders = byId((id, path) => async () => ({ ...forestSigns[id], model, svgRaw: await drawings[path]() }))

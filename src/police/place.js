// A participant link in a history event has the same destination when opened in
// place, in a new tab, or with a keyboard modifier. History text is not a directory filter.
export function policePlaceForRecord(place, id, fromHistory = false) {
  const clean = fromHistory || place.mode === 'history'
  return {
    ...place, id, mode: 'directory', event: '',
    ...(clean ? { query: '', category: 'all', family: 'all', change: 'all', historyStatus: 'all' } : {})
  }
}

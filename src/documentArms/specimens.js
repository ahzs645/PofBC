// The generator also retains the earlier PlateForge layout study.
export const documentSpecimens = {
  emblem: { id: 'reconstruction-hatched-line', number: 37 },
  'split-serif': { id: 'supplied-split-serif', number: 19 },
  government: { id: 'supplied-government-caption', number: 20 },
  'split-blackletter': { id: 'supplied-blackletter', number: 21 }
}

export const documentLayoutFor = id => Object.keys(documentSpecimens).find(key => documentSpecimens[key].id === id)

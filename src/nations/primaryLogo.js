// Some sites supply a vector for just the central figure or a faint background
// mark. Use it to draw the complete signature, and show that signature first.
export const nationDesigns = ({ logos }) => logos.filter(logo => !logo.preferredSource)
  .sort((a, b) => Number(Boolean(a.detail)) - Number(Boolean(b.detail))
    || Number(b.isVector) - Number(a.isVector)
    || Number(Boolean(b.primary)) - Number(Boolean(a.primary)))

/** Keep the same published source for the catalogue and its shared map index. */
export const primaryNationLogo = nation => nationDesigns(nation)[0] ?? null

// Section 12, PDF pages 3–5 list individual order numbers. The dimension
// tables on pages 7–8 abbreviate all the larger tabs to “CR-001-x Tabs”.
export const circleRoutes = [
  'CR-001',
  ...Array.from('abcefghij', route => ['', 'A', 'L', 'R'].map(arrow => 'CR-001-T' + route + arrow)).flat(),
  ...Array.from('kmnopqrs', route => 'CR-001-T' + route)
]
export const largeRouteCode = id => id + (id.length === 9 ? 'x' : '-x')
export const largeRouteOrders = new Map(circleRoutes.map(id => [largeRouteCode(id), id]))

// Line icons share a 24-unit grid. Labels alongside them carry the accessible names.
const paths = {
  'Health authorities': 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  'Crown corporations': 'M4 16 2 6l6 5 4-8 4 8 6-5-2 10zM5 20h14',
  Government: 'M2 9l10-6 10 6zM5 12v6m4-6v6m6-6v6m4-6v6M2 21h20',
  'Municipal police': 'M12 2c3 2 6 3 9 3v6c0 5-5 9-9 11-4-2-9-6-9-11V5c3 0 6-1 9-3zM12 8v6m-3-3h6',
  Municipalities: 'M2 21h20M4 21V8h6v13m0-18h9v18M7 12v1m0 3v1m7-10h1m-1 4h1m-1 4h1',
  'Regional transportation': 'M5 17V6q0-3 3-3h8q3 0 3 3v11q0 2-2 2H7q-2 0-2-2zM5 12h14M5 7h14M7 19v2m10-2v2M8 15.5h1m6 0h1',
  'School districts': 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  'Universities and colleges': 'M1 9l11-5 11 5-11 5zM6 12v5q6 5 12 0v-5m4-2v7',
  employers: 'M3 21h18M5 21V3h10v18m0-12h5v12M9 7h2m-2 4h2m-2 4h2',
  people: 'M15 21v-2a6 5 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0m4-3a4 4 0 0 1 0 7m1 4q4 1 4 5',
  positions: 'M5 7h14q3 0 3 3v8q0 2-3 2H5q-3 0-3-2v-8q0-3 3-3zM9 7V4h6v3M2 12q10 4 20 0m-10 1v3',
  trend: 'M2 18l7-7 4 4 9-10m-7 0h7v7',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',
  arrow: 'm9 6 6 6-6 6'
}

export const ExploreIcon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
    <path d={paths[name] ?? paths.employers} />
  </svg>
)

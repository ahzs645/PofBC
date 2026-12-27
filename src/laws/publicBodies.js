/** The public bodies people ask about, and the Act each works under. `node` is its page in Government. */
export const BODIES = [
  { id: 'bc-hydro', name: 'BC Hydro', act: '96212', node: 'bc-hydro' },
  { id: 'icbc', name: 'ICBC', act: '96228', node: 'icbc' },
  { id: 'translink', name: 'TransLink', act: '98030', node: 'translink', related: true },
  { id: 'bc-transit', name: 'BC Transit', act: '96038', node: 'bc-transit' },
  { id: 'bc-ferries', name: 'BC Ferries', act: '03014', node: 'bc-ferry-services-inc' },
  { id: 'worksafebc', name: 'WorkSafeBC', act: '19001', node: 'workers-compensation-board' },
  { id: 'elections-bc', name: 'Elections BC', act: '96106', node: 'chief-electoral-officer' },
  { id: 'school-district', name: 'A school district', act: '96412' },
  { id: 'health-authority', name: 'A health authority', act: '96180' },
  { id: 'police-force', name: 'A police force', act: '96367' },
  { id: 'university', name: 'A public university', act: '96468' },
  { id: 'ombudsperson', name: 'The Ombudsperson', act: '96340', node: 'ombudsperson' },
  { id: 'civil-resolution-tribunal', name: 'Civil Resolution Tribunal', act: '12025', node: 'sub-civil-resolution-tribunal' },
  { id: 'bc-assessment', name: 'BC Assessment', act: '96021', node: 'bc-assessment' },
  { id: 'utilities-commission', name: 'BC Utilities Commission', act: '96473', node: 'bc-utilities-commission' },
  { id: 'agricultural-land-commission', name: 'Agricultural Land Commission', act: '02036', node: 'agricultural-land-commission' }
]
/** The body a Government record is, if people ask about it here. */
export const bodyOf = (node) => BODIES.find((body) => body.node === node || body.id === node) ?? null
export const whatGoverns = ({ name }) => 'What governs ' + name.replace(/^(A|The) /, (word) => word.toLowerCase())

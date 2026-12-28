import { readFileSync } from 'node:fs'

export const commissions = {
  'childrens-commission-figures': {
    notes: 'Four children join hands above the name. The blue version from the 1999 annual report supplies all of the figure and letter outlines.',
    fidelityNote: 'The black ink and sizing follow the 100 × 78 pixel 2001 report. The shadows use the earlier cover’s linear gradients. Their exact darkness is uncertain in the small print.',
    body() {
      const file = new URL('../../../public/identity-archival-reports/childrens-commission-figures-blue.svg', import.meta.url)
      const svg = readFileSync(file, 'utf8')
      const ink = svg.slice(svg.indexOf('<defs>'), svg.indexOf('</svg>'))
        .replaceAll('#00529c', '#000000').replace('id="published"', 'id="from-1999-cover"')
      return `<g fill-rule="nonzero" transform="scale(.9514748 .9570552) translate(-87.38 -95.3)">\n${ink}</g>`
    }
  }
}

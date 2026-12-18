// The airport inventory as a module that both Vite and Node can import on demand: a dynamic import
// of the JSON itself needs an import attribute in Node, which Vite's dev server does not serve.
import facilities from './facilities.json' with { type: 'json' }

export default facilities

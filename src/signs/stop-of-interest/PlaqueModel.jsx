import SignModel from '../fire-danger/SignModel.jsx'
import { buildPlaque } from './model.js'

export default function PlaqueModel ({ module, ...props }) {
  return <SignModel {...props} module={{ ...module, installation: { spec: module.spec, build: buildPlaque } }} />
}

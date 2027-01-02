import SignModel from '../fire-danger/SignModel.jsx'
import { buildForestInstallation } from './installation.js'

// Keep the camera, part picking, exploded view and export controls shared.
export default function ForestModel({ module, ...props }) {
  return <SignModel {...props} module={{ ...module, installation: { spec: module.spec, build: buildForestInstallation } }} />
}

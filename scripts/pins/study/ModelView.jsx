import { useEffect, useRef, useState } from 'react'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export default function ModelView({ url, title, ratio = 1 }) {
  const canvas = useRef(null),
    action = useRef(null)
  const [status, setStatus] = useState('Loading model…')
  useEffect(() => {
    const el = canvas.current
    let renderer
    try {
      renderer = new T.WebGLRenderer({ canvas: el, antialias: true, alpha: true })
    } catch {
      setStatus('3D needs WebGL 2. The GLB download works independently.')
      return
    }
    const scene = new T.Scene(),
      camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 20)
    camera.position.set(1.65, 0.65, 4)
    const controls = new OrbitControls(camera, el)
    controls.enablePan = false
    controls.minZoom = 0.6
    controls.maxZoom = 5
    const env = new T.PMREMGenerator(renderer),
      room = new RoomEnvironment()
    const light = env.fromScene(room, 0.04, 0.1, 100, { size: 64 })
    room.dispose()
    scene.environment = light.texture
    scene.environmentIntensity = 0.52
    const key = new T.DirectionalLight(0xfff4dd, 1.25)
    key.position.set(-2, 4, 3)
    scene.add(key, new T.HemisphereLight(0xffffff, 0xf4efe6, 0.94))
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    const draw = () => renderer.render(scene, camera)
    const resize = () => {
      const w = el.clientWidth,
        h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.right = Math.max(1, w / h) * 1.19
      camera.top = Math.max(1, h / w) * 1.19
      camera.left = -camera.right
      camera.bottom = -camera.top
      camera.updateProjectionMatrix()
      draw()
    }
    action.current = (face) => {
      camera.position.set(face === 'side' ? 4 : 0, 0, face === 'side' ? 0 : face === 'back' ? -4 : 4)
      camera.zoom = 1
      camera.updateProjectionMatrix()
      controls.update()
      draw()
    }
    controls.addEventListener('change', draw)
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    let stopped = false
    function dispose(root) {
      root.traverse((m) => {
        if (!m.isMesh) return
        m.geometry.dispose()
        for (const mat of [m.material].flat()) {
          for (const value of Object.values(mat))
            if (value?.isTexture) {
              value.source?.data?.close?.()
              value.dispose()
            }
          mat.dispose()
        }
      })
    }
    new GLTFLoader().load(
      url,
      ({ scene: object }) => {
        if (stopped) {
          dispose(object)
          return
        }
        const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
        object.traverse((node) => {
          if (node.isMesh && node.material.map && anisotropy > 1) {
            node.material.map.anisotropy = anisotropy
            node.material.map.needsUpdate = true
          }
        })
        object.scale.set(ratio, ratio, 1)
        const box = new T.Box3().setFromObject(object),
          size = box.getSize(new T.Vector3())
        const scale = 2 / Math.max(size.x, size.y)
        object.position.copy(box.getCenter(new T.Vector3())).multiplyScalar(-scale)
        object.scale.multiplyScalar(scale)
        scene.add(object)
        controls.update()
        setStatus('')
        resize()
      },
      undefined,
      () => {
        if (!stopped) setStatus('The model could not be opened. Download the GLB to inspect it.')
      }
    )
    return () => {
      stopped = true
      observer.disconnect()
      controls.dispose()
      dispose(scene)
      env.dispose()
      light.dispose()
      renderer.dispose()
      action.current = null
    }
  }, [url, ratio])
  return (
    <div className="pin-collector-model">
      <canvas ref={canvas} aria-label={title + ' in 3D'} />
      {status ? (
        <div role="status">{status}</div>
      ) : (
        <div className="pin-turn">
          <button onClick={() => action.current('front')}>Front</button>
          <button onClick={() => action.current('back')}>Back</button>
          <button onClick={() => action.current('side')}>Side</button>
          <span>Drag to turn · scroll to zoom</span>
        </div>
      )}
    </div>
  )
}

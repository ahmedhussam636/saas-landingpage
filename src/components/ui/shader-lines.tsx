"use client"

import * as React from "react"
import * as THREE from "three"

export interface ShaderAnimationProps {
  className?: string
}

const VERTEX_SHADER = `
  void main() {
    gl_Position = vec4( position, 1.0 );
  }
`

const FRAGMENT_SHADER = `
  #define TWO_PI 6.2831853072
  #define PI 3.14159265359

  precision highp float;
  uniform vec2 resolution;
  uniform float time;

  float random (in float x) {
      return fract(sin(x)*1e4);
  }
  float random (vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898,78.233)))* 43758.5453123);
  }

  void main(void) {
    vec2 res = max(resolution, vec2(1.0));
    vec2 uv = (gl_FragCoord.xy * 2.0 - res.xy) / min(res.x, res.y);

    vec2 fMosaicScal = vec2(4.0, 2.0);
    vec2 vScreenSize = vec2(256.0, 256.0);
    uv.x = floor(uv.x * vScreenSize.x / fMosaicScal.x) / (vScreenSize.x / fMosaicScal.x);
    uv.y = floor(uv.y * vScreenSize.y / fMosaicScal.y) / (vScreenSize.y / fMosaicScal.y);

    float t = time * 0.05 + random(uv.x) * 0.08;
    float lineWidth = 0.0018;

    vec3 color = vec3(0.0);
    for(int j = 0; j < 3; j++){
      for(int i = 0; i < 5; i++){
        float wave = fract(t - 0.01 * float(j) + float(i) * 0.01) * 5.0
          - length(uv)
          + mod(uv.x + uv.y, 0.2);
        color[j] += lineWidth * float(i * i) / max(abs(wave), 0.004);
      }
    }

    gl_FragColor = vec4(clamp(vec3(color[2], color[1], color[0]), 0.0, 1.0), 1.0);
  }
`

function detectSoftwareGl(): boolean {
  let probe: HTMLCanvasElement | null = null
  let gl: WebGL2RenderingContext | null = null
  try {
    probe = document.createElement("canvas")
    gl = probe.getContext("webgl2")
    if (!gl) return true
    const dbg = gl.getExtension("WEBGL_debug_renderer_info")
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "") : ""
    return /SwiftShader|llvmpipe|Software/i.test(renderer)
  } catch {
    return true
  } finally {
    gl?.getExtension("WEBGL_lose_context")?.loseContext()
    probe = null
  }
}

export function ShaderAnimation({ className = "" }: ShaderAnimationProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isSoftwareGl = detectSoftwareGl()
    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: isSoftwareGl ? "low-power" : "high-performance",
      })
    } catch {
      return
    }

    renderer.setPixelRatio(dpr)
    renderer.domElement.style.display = "block"
    renderer.domElement.style.width = "100%"
    renderer.domElement.style.height = "100%"
    container.appendChild(renderer.domElement)

    const camera = new THREE.Camera()
    camera.position.z = 1
    const scene = new THREE.Scene()
    const geometry = new THREE.PlaneGeometry(2, 2)

    const uniforms = {
      time: { value: 2.0 },
      resolution: { value: new THREE.Vector2(1, 1) },
    }

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      depthWrite: false,
      depthTest: false,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const syncSize = () => {
      const w = Math.max(1, container.clientWidth)
      const h = Math.max(1, container.clientHeight)
      renderer.setSize(w, h, false)
      uniforms.resolution.value.set(w * dpr, h * dpr)
    }
    syncSize()

    const ro = new ResizeObserver(syncSize)
    ro.observe(container)

    let rafId = 0
    let disposed = false
    let lastNow = performance.now()
    const glCtx = renderer.getContext() as WebGL2RenderingContext | WebGLRenderingContext

    const afterDraw = (onReady: () => void) => {
      if (!isSoftwareGl) {
        rafId = requestAnimationFrame(onReady)
        return
      }
      if ("fenceSync" in glCtx && typeof glCtx.fenceSync === "function") {
        const sync = glCtx.fenceSync(glCtx.SYNC_GPU_COMMANDS_COMPLETE, 0)
        if (sync) {
          const check = () => {
            if (disposed) return
            const status = glCtx.clientWaitSync(sync, 0, 0)
            if (status === glCtx.TIMEOUT_EXPIRED) {
              rafId = requestAnimationFrame(check)
            } else {
              glCtx.deleteSync(sync)
              onReady()
            }
          }
          rafId = requestAnimationFrame(check)
          return
        }
      }
      rafId = requestAnimationFrame(onReady)
    }

    const animate = (now: number) => {
      if (disposed) return
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000))
      lastNow = now
      uniforms.time.value += dt * 2.2
      renderer.render(scene, camera)
      if (!reducedMotion) {
        afterDraw(() => {
          if (!disposed) animate(performance.now())
        })
      }
    }

    if (reducedMotion) {
      renderer.render(scene, camera)
    } else {
      rafId = requestAnimationFrame(animate)
    }

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      ro.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={
        className
          ? `w-full bg-black overflow-hidden ${className}`
          : "w-full h-screen bg-black overflow-hidden"
      }
    />
  )
}

export default ShaderAnimation

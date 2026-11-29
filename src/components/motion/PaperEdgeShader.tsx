import { useEffect, useRef } from 'react'

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const EDGE_FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_offset;
uniform float u_proportion;
uniform float u_rotation;
uniform float u_distortion;
uniform float u_softness;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform vec3 u_color3;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  float t = u_time + u_offset * 0.001;

  float n1 = valueNoise(vec2(uv.x * 2.4 + t * 0.18, uv.y * 2.0 + t * 0.08));
  float n2 = valueNoise(vec2(uv.x * 3.1 - t * 0.14, uv.y * 2.4 - t * 0.06));
  float distScale = u_distortion / 0.04;

  float topDist = 1.0 - uv.y;
  float waveOffset =
    ((n1 - 0.5) * 0.08 + (n2 - 0.5) * 0.06) * distScale +
    cos((uv.x - 0.5) * 3.14159) * 0.055;
  float edgePos = topDist - waveOffset + (0.42 - u_proportion) * 0.15;

  float band1 = smoothstep(0.11, 0.24, edgePos);
  float band2 = smoothstep(0.24, 0.36, edgePos);

  vec3 col = mix(u_color3, u_color2, band1);
  col = mix(col, u_color1, band2);

  gl_FragColor = vec4(col, 1.0);
}
`

const CHECKS_FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_offset;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  float t = u_time + u_offset * 0.001;

  float n1 = valueNoise(uv * 3.5 + vec2(t * 0.4, -t * 0.2));
  float n2 = valueNoise(uv * 3.5 - vec2(t * 0.3, t * 0.25));
  float wave = sin((uv.x + n1 * 0.25) * 10.0 - t * 0.9) * cos((uv.y + n2 * 0.25) * 6.0 + t * 0.7);
  float shimmer = smoothstep(-0.2, 0.85, wave);

  vec4 c0 = vec4(0.118, 0.078, 0.063, 0.0);
  vec4 c1 = vec4(0.898, 0.757, 0.541, 0.22);
  vec4 c2 = vec4(0.761, 0.631, 0.424, 0.32);

  vec4 col = mix(c0, c1, smoothstep(0.15, 0.65, shimmer));
  col = mix(col, c2, smoothstep(0.55, 1.0, shimmer));

  gl_FragColor = col;
}
`

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * WebGL1 GLSL "Edge" and "Checks" shader with IntersectionObserver pause and CSS gradient fallback.
 */
export function PaperEdgeShader({
  variant = 'edge',
  className = 'absolute inset-0 h-full w-full',
}: {
  variant?: 'edge' | 'checks'
  className?: string
}) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const fallbackRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const canvas = canvasRef.current
    if (!wrapper || !canvas) return

    let gl: WebGLRenderingContext | null = null
    try {
      gl =
        (canvas.getContext('webgl', {
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
        }) as WebGLRenderingContext | null) ||
        (canvas.getContext('experimental-webgl', {
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
        }) as WebGLRenderingContext | null)
    } catch {
      gl = null
    }

    if (!gl) return

    const fragSource = variant === 'edge' ? EDGE_FRAGMENT_SHADER : CHECKS_FRAGMENT_SHADER
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSource)
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs)
      if (fs) gl.deleteShader(fs)
      return
    }

    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return
    }

    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return
    }

    const buffer = gl.createBuffer()
    if (!buffer) {
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const posLoc = gl.getAttribLocation(program, 'a_position')
    const uResolution = gl.getUniformLocation(program, 'u_resolution')
    const uTime = gl.getUniformLocation(program, 'u_time')
    const uOffset = gl.getUniformLocation(program, 'u_offset')
    const uProportion = gl.getUniformLocation(program, 'u_proportion')
    const uRotation = gl.getUniformLocation(program, 'u_rotation')
    const uDistortion = gl.getUniformLocation(program, 'u_distortion')
    const uSoftness = gl.getUniformLocation(program, 'u_softness')
    const uColor1 = gl.getUniformLocation(program, 'u_color1')
    const uColor2 = gl.getUniformLocation(program, 'u_color2')
    const uColor3 = gl.getUniformLocation(program, 'u_color3')

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let isIntersecting = true
    let isDisposed = false
    let rafId = 0
    let time = 0
    let lastTimestamp = 0

    const resizeCanvas = () => {
      const rect = wrapper.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = Math.max(1, Math.floor(rect.width * dpr))
      const height = Math.max(1, Math.floor(rect.height * dpr))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const renderFrame = () => {
      if (isDisposed) return
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.useProgram(program)

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.enableVertexAttribArray(posLoc)
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

      if (uResolution) gl.uniform2f(uResolution, canvas.width, canvas.height)
      if (uTime) gl.uniform1f(uTime, time)
      if (uOffset) gl.uniform1f(uOffset, -10000.0)

      if (variant === 'edge') {
        const isDesktop = window.innerWidth >= 768
        const proportion = isDesktop ? 0.42 : 0.31
        const rotation = ((isDesktop ? -114 : -111) * Math.PI) / 180
        if (uProportion) gl.uniform1f(uProportion, proportion)
        if (uRotation) gl.uniform1f(uRotation, rotation)
        if (uDistortion) gl.uniform1f(uDistortion, 0.04)
        if (uSoftness) gl.uniform1f(uSoftness, 0.56)
        if (uColor1) gl.uniform3f(uColor1, 30 / 255, 20 / 255, 16 / 255)
        if (uColor2) gl.uniform3f(uColor2, 128 / 255, 96 / 255, 68 / 255)
        if (uColor3) gl.uniform3f(uColor3, 248 / 255, 245 / 255, 239 / 255)
      }

      gl.drawArrays(gl.TRIANGLES, 0, 6)
      if (fallbackRef.current) {
        fallbackRef.current.style.opacity = '0'
      }
    }

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const tick = (now: number) => {
      if (isDisposed || !isIntersecting || document.hidden || prefersReducedMotion) {
        rafId = 0
        return
      }
      if (lastTimestamp === 0) {
        lastTimestamp = now
      }
      const dt = Math.min((now - lastTimestamp) / 1000, 0.1)
      lastTimestamp = now
      // Skip GPU work while a full-screen dialog covers the page.
      if (document.documentElement.hasAttribute('data-sheet-open')) {
        rafId = requestAnimationFrame(tick)
        return
      }
      time += dt * 0.55
      renderFrame()
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame()
        return
      }
      if (!rafId && isIntersecting && !document.hidden && !isDisposed) {
        lastTimestamp = 0
        rafId = requestAnimationFrame(tick)
      }
    }

    resizeCanvas()
    renderFrame()

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resizeCanvas()
            renderFrame()
          })
        : null
    resizeObserver?.observe(wrapper)

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0]
              isIntersecting = entry ? entry.isIntersecting : true
              if (isIntersecting && !document.hidden) {
                startLoop()
              } else {
                stopLoop()
              }
            },
            { threshold: 0.1 },
          )
        : null
    intersectionObserver?.observe(wrapper)

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else if (isIntersecting) {
        startLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    startLoop()

    return () => {
      isDisposed = true
      stopLoop()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      gl?.deleteBuffer(buffer)
      gl?.deleteProgram(program)
      gl?.deleteShader(vs)
      gl?.deleteShader(fs)
    }
  }, [variant])

  return (
    <div ref={wrapperRef} aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <div
        ref={fallbackRef}
        className="absolute inset-0"
        style={{
          background:
            variant === 'edge'
              ? 'linear-gradient(180deg, #F8F5EF 0%, #806044 45%, #1E1410 72%)'
              : 'radial-gradient(ellipse at center, rgba(229,193,138,0.28) 0%, rgba(194,161,108,0.16) 55%, rgba(30,20,16,0) 100%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  )
}

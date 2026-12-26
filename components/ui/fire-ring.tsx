'use client'

/**
 * A thin ring of fire for a round picture, drawn with WebGL. Decorative.
 *
 * Fills its positioned parent, which should be FIRE_RING_SCALE times as wide as the picture and centred behind it.
 * It holds still off screen and for visitors who ask for reduced motion, and draws nothing without WebGL.
 */

import { useEffect, useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

/** The canvas's width relative to the picture's; the room between them is for the flames */
export const FIRE_RING_SCALE = 1.5

const VERTEX = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }
`

// Distances are in picture radii, so the picture's edge is at 1.0
const FRAGMENT = `
precision highp float;
uniform float time;
uniform float size;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float sum = 0.0;
  float weight = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += weight * noise(p);
    p = p * 2.03 + 17.1;
    weight *= 0.5;
  }
  return sum / 0.9375;
}

void main() {
  vec2 p = (gl_FragCoord.xy / size * 2.0 - 1.0) * ${FIRE_RING_SCALE.toFixed(2)};
  float r = length(p);
  gl_FragColor = vec4(0.0);
  if (r < 0.96 || r > 1.48) return;

  // The noise streams upward, so flames rise off the top and lick along the sides
  vec2 flow = vec2(p.x * 8.0, p.y * 3.4 - time * 1.9);
  float bend = fbm(flow * 0.7 + vec2(4.0, -time * 0.3));
  float flame = smoothstep(0.3, 0.78, fbm(flow + vec2(bend * 1.8, 0.0)));

  // Short at the bottom, tallest at the top
  float up = p.y / r * 0.5 + 0.5;
  float reach = 0.02 + mix(0.04, 0.27, up * up) * flame;
  float heat = clamp(1.0 - (r - 1.0) / reach, 0.0, 1.0);

  vec3 color = mix(vec3(0.85, 0.12, 0.02), vec3(1.0, 0.42, 0.04), smoothstep(0.08, 0.5, heat));
  color = mix(color, vec3(1.0, 0.8, 0.28), smoothstep(0.55, 0.95, heat));
  float alpha = smoothstep(0.0, 0.45, heat);
  gl_FragColor = vec4(color * alpha, alpha);
}
`

function createFire(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false })
  const program = gl?.createProgram()
  if (!gl || !program) return null

  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  // One triangle that covers the canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const corner = gl.getAttribLocation(program, 'corner')
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

  const time = gl.getUniformLocation(program, 'time')
  const size = gl.getUniformLocation(program, 'size')

  return (seconds: number) => {
    // Fire is soft, so extra pixels on dense screens would cost more than they show
    const pixels = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 1.5))
    if (canvas.width !== pixels) {
      canvas.width = pixels
      canvas.height = pixels
      gl.viewport(0, 0, pixels, pixels)
    }
    gl.uniform1f(size, pixels)
    gl.uniform1f(time, seconds)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}

export function FireRing({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const inView = useInView(ref)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || !inView) return
    const draw = createFire(canvas)
    if (!draw) return

    if (reduceMotion) {
      const still = new ResizeObserver(() => draw(4))
      still.observe(canvas)
      return () => still.disconnect()
    }

    let frame = requestAnimationFrame(function loop(now) {
      // Starts over every ten minutes: the noise turns blocky on phones once the numbers grow large
      draw((now / 1000) % 600)
      frame = requestAnimationFrame(loop)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView, reduceMotion])

  return <canvas ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 h-full w-full', className)} />
}

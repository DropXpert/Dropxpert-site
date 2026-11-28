import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';
import './QuantumBackdrop.css';

const VERT = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uReduced;

in vec2 vUv;
out vec4 fragColor;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    value += amp * snoise(p);
    p = rot * p * 2.02;
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  float t = uReduced > 0.5 ? 1.5 : uTime * 0.14;

  vec2 mousePos = (uMouse - 0.5) * vec2(aspect, 1.0);
  float mouseDist = length(p - mousePos);
  float mouseAura = exp(-mouseDist * mouseDist * 3.8);

  vec2 q = vec2(
    fbm(p * 1.45 + vec2(0.0, t * 0.45) + uScroll * 0.35),
    fbm(p * 1.45 + vec2(5.2, 1.3) - vec2(t * 0.3, 0.0))
  );

  vec2 r = vec2(
    fbm(p * 1.7 + 1.8 * q + vec2(1.7, 9.2) + 0.15 * t + mouseAura * 0.25),
    fbm(p * 1.7 + 1.8 * q + vec2(8.3, 2.8) - 0.12 * t)
  );

  float f = fbm(p * 1.35 + r);
  float silk = smoothstep(0.05, 0.85, f * 0.5 + 0.5);

  vec3 obsidian = vec3(0.018, 0.020, 0.032);
  vec3 indigo   = vec3(0.28, 0.31, 0.86);
  vec3 cyan     = vec3(0.14, 0.78, 0.86);
  vec3 violet   = vec3(0.58, 0.34, 0.94);

  vec3 col = obsidian;
  float ribbonA = smoothstep(0.32, 0.92, silk + 0.12 * sin(p.x * 2.4 + t));
  float ribbonB = smoothstep(0.45, 0.98, fbm(p * 2.1 - r + t * 0.2) * 0.5 + 0.5);

  col = mix(col, indigo * 0.38, ribbonA * 0.72);
  col += cyan * pow(ribbonB, 2.2) * 0.24;
  col += violet * pow(silk, 3.0) * 0.22;

  // Interactive cursor luminance & subtle scroll hue shift
  vec3 cursorTint = mix(cyan, violet, 0.5 + 0.5 * sin(uScroll * 4.0 + t));
  col += cursorTint * mouseAura * 0.22;

  // Top studio rim light + bottom depth fade
  float topGlow = exp(-pow((uv.y - 0.92) * 2.3, 2.0)) * 0.16;
  col += mix(indigo, cyan, uv.x) * topGlow;

  // Radial vignette to keep edges deep & text ultra-legible
  float vig = smoothstep(1.35, 0.28, length((uv - 0.5) * vec2(1.15, 1.0)));
  col *= mix(0.42, 1.0, vig);

  // Subtle dither to eliminate 8-bit gradient banding on dark displays
  float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (dither - 0.5) * (1.5 / 255.0);

  fragColor = vec4(col, 1.0);
}
`;

const QuantumBackdrop = ({ scrollProgress = 0 }) => {
  const hostRef = useRef(null);
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    let renderer;
    let rafId = 0;
    let destroyed = false;

    try {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer = new Renderer({
        dpr,
        alpha: false,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const gl = renderer?.gl;
    if (!gl || !gl.canvas) return undefined;

    const canvas = gl.canvas;
    canvas.className = 'quantum-backdrop__canvas';
    host.appendChild(canvas);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: [host.clientWidth || 1, host.clientHeight || 1] },
      uMouse: { value: [0.5, 0.55] },
      uScroll: { value: scrollRef.current },
      uReduced: { value: reduced ? 1 : 0 },
    };

    let program;
    let mesh;
    try {
      const geometry = new Triangle(gl);
      program = new Program(gl, { vertex: VERT, fragment: FRAG, uniforms });
      mesh = new Mesh(gl, { geometry, program });
    } catch {
      if (canvas.parentNode === host) host.removeChild(canvas);
      return undefined;
    }

    const targetMouse = [0.5, 0.55];
    const currentMouse = [0.5, 0.55];

    const resize = () => {
      if (destroyed || !host) return;
      const w = Math.max(host.clientWidth, 1);
      const h = Math.max(host.clientHeight, 1);
      renderer.setSize(w, h);
      uniforms.uResolution.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
    };

    const onPointerMove = (e) => {
      targetMouse[0] = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse[1] = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const start = performance.now();
    const renderFrame = (now) => {
      if (destroyed) return;
      const elapsed = (now - start) / 1000;
      currentMouse[0] += (targetMouse[0] - currentMouse[0]) * 0.06;
      currentMouse[1] += (targetMouse[1] - currentMouse[1]) * 0.06;

      uniforms.uTime.value = elapsed;
      uniforms.uMouse.value = [currentMouse[0], currentMouse[1]];
      uniforms.uScroll.value += (scrollRef.current - uniforms.uScroll.value) * 0.08;

      renderer.render({ scene: mesh });

      if (!reduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (canvas.parentNode === host) host.removeChild(canvas);
      gl.getExtension?.('WEBGL_lose_context')?.loseContext?.();
    };
  }, []);

  return (
    <div className="quantum-backdrop" aria-hidden="true">
      <div className="quantum-backdrop__webgl" ref={hostRef} />
      <div className="quantum-backdrop__grid" />
      <div className="quantum-backdrop__grain" />
      <div className="quantum-backdrop__vignette" />
    </div>
  );
};

export default QuantumBackdrop;

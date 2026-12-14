"use client";

import { useEffect, useId, useRef, useState } from "react";

interface HeroBackdropProps {
  isAr: boolean;
}

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

const VERT_SRC = `attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `precision mediump float;
varying vec2 v_uv;
uniform float u_phase;
uniform float u_rtl;
uniform vec3 u_from;
uniform vec3 u_to;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float arcBand(float s, float y, float baseY, float rise, float curve, float width, float phaseShift, float noise) {
  float drift = 0.025 * sin(u_phase + phaseShift + s * 2.1) + 0.014 * cos(u_phase * 2.0 - s * 1.4);
  float center = baseY + rise * s + curve * s * s + drift;
  float dist = abs(y - center);
  float dither = (noise - 0.5) * 0.075 * width;
  float taper = smoothstep(0.0, 0.25, s + 0.14) * (1.0 - smoothstep(0.68, 1.15, s));
  return (1.0 - smoothstep(0.0, width, dist + dither)) * taper;
}

void main() {
  float px = mix(v_uv.x, 1.0 - v_uv.x, u_rtl);
  float py = v_uv.y;
  float s = clamp(1.06 - px, 0.0, 1.15);

  float n = hash(gl_FragCoord.xy + vec2(sin(u_phase) * 37.0, cos(u_phase) * 53.0));

  float r1 = arcBand(s, py, -0.04, 0.42, -0.14, 0.22, 0.0, n);
  float r2 = arcBand(s, py, 0.05, 0.62, -0.18, 0.20, 1.7, n);
  float r3 = arcBand(s, py, 0.14, 0.78, -0.22, 0.18, 3.4, n);
  float r4 = arcBand(s, py, -0.08, 0.26, -0.06, 0.26, 4.9, n);

  float glow = clamp(r1 * 0.62 + r2 * 0.52 + r3 * 0.38 + r4 * 0.56, 0.0, 1.0);
  float cornerBoost = exp(-dot(vec2(1.0 - px, py), vec2(1.15, 1.85)) * 2.3) * 0.46;
  float energy = clamp(glow * 0.72 + cornerBoost, 0.0, 1.0);

  vec3 base = vec3(0.02745);
  vec3 tint = mix(u_from, u_to, smoothstep(0.18, 0.92, energy + (r1 + r2) * 0.3));
  vec3 col = mix(base, tint, energy * 0.82);

  float grain = (n - 0.5) * 0.068;
  col = clamp(col + grain * (0.35 + energy * 0.85), 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}`;

function parseCssHex(raw: string, fallback: [number, number, number]): [number, number, number] {
  const hex = raw.trim().replace(/^#/, "");
  if (hex.length !== 6) return fallback;
  const n = Number.parseInt(hex, 16);
  if (Number.isNaN(n)) return fallback;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function shouldForceStatic(): boolean {
  if (typeof window === "undefined") return true;
  if (window.innerWidth < 768) return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  if (nav.connection?.saveData) return true;
  const eff = nav.connection?.effectiveType;
  if (eff === "slow-2g" || eff === "2g" || eff === "3g") return true;
  return false;
}

export function HeroBackdrop({ isAr }: HeroBackdropProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [glReady, setGlReady] = useState(false);
  const noiseFilterId = useId();
  const isArRef = useRef(isAr);

  useEffect(() => {
    isArRef.current = isAr;
  }, [isAr]);

  useEffect(() => {
    if (shouldForceStatic()) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    let stopped = false;
    let rafId = 0;
    let idleHandle = 0;
    let timeoutHandle = 0;
    let cleanupGl: (() => void) | null = null;

    const init = () => {
      if (stopped || shouldForceStatic()) return;

      const gl =
        (canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }) as WebGLRenderingContext | null) ||
        (canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }) as WebGLRenderingContext | null);
      if (!gl) return;

      const compile = (type: number, src: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) return;

      const prog = gl.createProgram();
      if (!prog) return;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

      const locPos = gl.getAttribLocation(prog, "a_pos");
      const uPhase = gl.getUniformLocation(prog, "u_phase");
      const uRtl = gl.getUniformLocation(prog, "u_rtl");
      const uFrom = gl.getUniformLocation(prog, "u_from");
      const uTo = gl.getUniformLocation(prog, "u_to");

      const cs = getComputedStyle(wrap);
      const fromRgb = parseCssHex(cs.getPropertyValue("--brand-from"), [1, 0.353, 0.122]);
      const toRgb = parseCssHex(cs.getPropertyValue("--brand-to"), [1, 0.702, 0.42]);

      const syncSize = () => {
        const rect = wrap.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width * 0.5));
        const h = Math.max(1, Math.round(rect.height * 0.5));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        }
      };

      syncSize();
      const ro = new ResizeObserver(() => {
        if (shouldForceStatic()) {
          setGlReady(false);
          pause();
          return;
        }
        syncSize();
      });
      ro.observe(wrap);

      let inView = true;
      let lastDraw = 0;
      const startTime = performance.now();
      let announcedReady = false;

      const render = (now: number) => {
        if (stopped || !inView || document.hidden || shouldForceStatic()) {
          rafId = 0;
          return;
        }
        rafId = requestAnimationFrame(render);
        if (now - lastDraw < 33.3 && lastDraw !== 0) return;
        lastDraw = now;

        const phase = (((now - startTime) % 28000) / 28000) * Math.PI * 2;
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(locPos);
        gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
        gl.uniform1f(uPhase, phase);
        gl.uniform1f(uRtl, isArRef.current ? 1.0 : 0.0);
        gl.uniform3f(uFrom, fromRgb[0], fromRgb[1], fromRgb[2]);
        gl.uniform3f(uTo, toRgb[0], toRgb[1], toRgb[2]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        if (!announcedReady) {
          announcedReady = true;
          setGlReady(true);
        }
      };

      const startLoop = () => {
        if (!rafId && !stopped && inView && !document.hidden && !shouldForceStatic()) {
          rafId = requestAnimationFrame(render);
        }
      };

      const pause = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          if (inView) startLoop();
          else pause();
        },
        { threshold: 0.02 }
      );
      io.observe(wrap);

      const onVisibility = () => {
        if (document.hidden) pause();
        else startLoop();
      };
      document.addEventListener("visibilitychange", onVisibility);

      const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const onMotion = () => {
        if (mqMotion.matches) {
          setGlReady(false);
          pause();
        }
      };
      mqMotion.addEventListener?.("change", onMotion);

      startLoop();

      cleanupGl = () => {
        pause();
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        mqMotion.removeEventListener?.("change", onMotion);
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      idleHandle = win.requestIdleCallback(init, { timeout: 600 });
    } else {
      timeoutHandle = window.setTimeout(init, 60);
    }

    return () => {
      stopped = true;
      if (idleHandle && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle) window.clearTimeout(timeoutHandle);
      cleanupGl?.();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Pure CSS Static Arched Ribbon Fallback (immediate render & permanent on mobile / slow / reduced-motion) */}
      <div className="hero-backdrop-static absolute inset-0" />

      {/* Subtle Film Grain Overlay on Fallback */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.06]"
        aria-hidden="true"
      >
        <filter id={noiseFilterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${noiseFilterId})`} />
      </svg>

      {/* Hardware-accelerated Low-Res WebGL Ribbon Canvas (fades in after first paint when idle) */}
      <canvas
        ref={canvasRef}
        className={`hero-backdrop-canvas absolute inset-0 h-full w-full transition-opacity duration-500 ${
          glReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

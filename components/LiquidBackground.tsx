"use client";

import { useEffect, useRef } from "react";
import { Renderer, Camera, Transform, Program, Mesh, Plane } from "ogl";

export default function LiquidBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const renderer = new Renderer({
      dpr: Math.min(2, window.devicePixelRatio),
      alpha: false, // fundo preto real
    });

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 1);

    gl.canvas.style.position = "fixed";
    gl.canvas.style.inset = "0";
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.zIndex = "0";

    el.appendChild(gl.canvas);

    const camera = new Camera(gl);
    camera.position.z = 1;

    const scene = new Transform();

    const vertex = `
      attribute vec3 position;
      attribute vec2 uv;

      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    // MAIS FUMAÇA (difuso) + reação ao mouse + laranja controlado
    const fragment = `
      precision highp float;

      uniform float uTime;
      uniform vec2 uMouse; // 0..1
      uniform vec2 uRes;   // px

      varying vec2 vUv;

      float hash(vec2 p){
        p = fract(p*vec2(123.34, 345.45));
        p += dot(p, p+34.345);
        return fract(p.x*p.y);
      }

      float noise(vec2 p){
        vec2 i = floor(p);
        vec2 f = fract(p);
        float a = hash(i);
        float b = hash(i + vec2(1., 0.));
        float c = hash(i + vec2(0., 1.));
        float d = hash(i + vec2(1., 1.));
        vec2 u = f*f*(3.0-2.0*f);
        return mix(a, b, u.x) + (c - a)*u.y*(1.0-u.x) + (d - b)*u.x*u.y;
      }

      float fbm(vec2 p){
        float v = 0.0;
        float a = 0.55;
        for(int i=0;i<6;i++){
          v += a * noise(p);
          p *= 2.02;
          a *= 0.52;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;

        // Corrige proporção pra não esticar
        float aspect = uRes.x / uRes.y;
        vec2 p = vec2((uv.x - 0.5) * aspect, (uv.y - 0.5));

        float t = uTime * 0.16;

        // Campo base (movimento suave)
        float f1 = fbm(p * 2.0 + vec2(t, -t));
        float f2 = fbm(p * 3.6 + vec2(-t*1.1, t*0.95));

        vec2 warp = vec2(f1 - 0.5, f2 - 0.5);

        // Mouse (em coords com aspect)
        vec2 m = vec2((uMouse.x - 0.5) * aspect, (uMouse.y - 0.5));
        float md = length(p - m);
        float mouseInfluence = smoothstep(1.00, 0.0, md);

        // Distorção mais “líquida” mas suave (sem estourar)
        p += warp * (0.35 + 0.40 * mouseInfluence);
        p += (m - p) * (0.12 * mouseInfluence);

        // ======= MAIS FUMAÇA (difuso) =======
        // baixa frequência = fumaça grande / suave
        float field = fbm(p * 2.4 + vec2(t*0.7, t*0.55));
        float filaments = smoothstep(0.60, 0.98, field); // poucas linhas

        // fumaça “massa” de verdade
        float cloud = fbm(p * 1.35 + vec2(-t*0.35, t*0.30));
        cloud = smoothstep(0.18, 0.95, cloud); // mais preenchida

        // energia: fumaça domina
        float energy = cloud * 1.15 + pow(filaments, 2.0) * 0.18;

        // Vinheta suave (deixa o centro respirar)
        float vignette = smoothstep(1.45, 0.18, length(p));

        // Laranja controlado (bonito, não grita)
        vec3 orange1 = vec3(1.0, 0.34, 0.06);
        vec3 orange2 = vec3(1.0, 0.58, 0.16);

        float heat = clamp(energy, 0.0, 1.0);
        vec3 col = mix(orange1, orange2, heat);

        // Glow “neblina”
        float bloom = pow(energy, 2.2) * 0.9;

        // Intensidade geral (ajuste aqui se quiser)
        float intensity = 0.55; // 0.45 mais discreto | 0.55 equilibrado | 0.65 mais forte
        float bloomAmt  = 0.40; // 0.30 discreto | 0.40 bonito | 0.55 mais glow

        vec3 finalCol = col * (energy * 1.20 * intensity) + orange2 * (bloom * bloomAmt);

        // (Opcional) deixa mais “Lusion”: concentra mais à esquerda
        float leftMask = smoothstep(1.2, -0.4, p.x);
        finalCol *= mix(0.50, 1.0, leftMask);

        finalCol *= vignette;
        finalCol *= 0.92;

        finalCol = min(finalCol, vec3(1.0));
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `;

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: [0.5, 0.5] },
        uRes: { value: [window.innerWidth, window.innerHeight] },
      },
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new Mesh(gl, {
      geometry: new Plane(gl, { width: 2, height: 2 }),
      program,
    });
    mesh.setParent(scene);

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      program.uniforms.uRes.value = [window.innerWidth, window.innerHeight];
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const start = performance.now();

    const loop = (now: number) => {
      program.uniforms.uTime.value = (now - start) / 1000;
      program.uniforms.uMouse.value = [mouse.x, mouse.y];
      renderer.render({ scene, camera });
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      if (gl.canvas.parentNode) gl.canvas.parentNode.removeChild(gl.canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}

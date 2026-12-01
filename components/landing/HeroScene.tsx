"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@wrksz/themes/client";
import { cn } from "@/lib/utils";

type SceneApi = { setDark: (value: boolean) => void };

/**
 * Procedural hero backdrop.
 *
 * A single three.js canvas paints the brand's mesh gradient as a thin
 * rainbow horizon line plus a receding dot-grid. No images, no heavy
 * dependencies on first paint — three is loaded after mount.
 */
export default function HeroScene({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<SceneApi | null>(null);
  const darkRef = useRef(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const dark = resolvedTheme === "dark";
    darkRef.current = dark;
    apiRef.current?.setDark(dark);
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const host = container;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function init() {
      const THREE = await import("three");
      if (disposed) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      let width = host.clientWidth || 1;
      let height = host.clientHeight || 1;

      const renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height, false);
      renderer.autoClear = false;
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      host.appendChild(renderer.domElement);

      // ── backdrop: brand gradient horizon ───────────────────────
      const bgScene = new THREE.Scene();
      const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const bgUniforms = {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(width, height) },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
        uDark: { value: darkRef.current ? 1 : 0 },
      };

      const bgMaterial = new THREE.ShaderMaterial({
        uniforms: bgUniforms,
        depthTest: false,
        depthWrite: false,
        vertexShader: /* glsl */ `
          void main() {
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision highp float;

          uniform float uTime;
          uniform vec2 uRes;
          uniform vec2 uPointer;
          uniform float uDark;

          vec3 brand(float x) {
            vec3 blue   = vec3(0.000, 0.486, 0.941); // #007cf0
            vec3 cyan   = vec3(0.314, 0.890, 0.761); // #50e3c2
            vec3 violet = vec3(0.474, 0.157, 0.792); // #7928ca
            vec3 pink   = vec3(1.000, 0.000, 0.502); // #ff0080
            vec3 coral  = vec3(1.000, 0.302, 0.302); // #ff4d4d
            vec3 amber  = vec3(0.976, 0.796, 0.157); // #f9cb28

            vec3 c = mix(blue, cyan, smoothstep(0.00, 0.22, x));
            c = mix(c, violet, smoothstep(0.18, 0.44, x));
            c = mix(c, pink, smoothstep(0.40, 0.62, x));
            c = mix(c, coral, smoothstep(0.60, 0.80, x));
            c = mix(c, amber, smoothstep(0.78, 1.00, x));
            return c;
          }

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }

          void main() {
            vec2 uv = gl_FragCoord.xy / uRes;
            float t = uTime * 0.25;

            // horizon drifts slowly; the pointer nudges it
            float horizon = 0.285
              + 0.020 * sin(uv.x * 3.2 + t * 0.9)
              + 0.008 * sin(uv.x * 7.7 - t * 0.6)
              + (uPointer.y - 0.5) * 0.025;

            float d = (uv.y - horizon);
            float glow = exp(-pow(d / 0.085, 2.0));
            float haze = exp(-pow(d / 0.22, 2.0)) * 0.28;
            float core = exp(-pow(d / 0.0035, 2.0));

            float gx = clamp(
              uv.x + 0.045 * sin(uv.y * 5.0 + t * 1.4) + (uPointer.x - 0.5) * 0.04,
              0.0,
              1.0
            );

            vec3 tint = brand(gx);
            vec3 glowCol = tint * (glow * 0.55 + haze + core * 1.15);

            vec3 bg = mix(vec3(0.9804), vec3(0.0392), uDark);
            vec3 col;

            if (uDark < 0.5) {
              // Tint toward the gradient over the near-white canvas. Screen
              // blending would wash saturated hues back to white.
              float amount = clamp(
                glow * 0.5 + haze * 0.22 + core * 0.55,
                0.0,
                0.68
              );
              col = mix(bg, clamp(tint, 0.0, 1.0), amount);
            } else {
              col = bg + glowCol * 0.72;
            }

            // soft vignette toward the top corners
            vec2 p = uv - vec2(0.5, 0.2);
            p.x *= uRes.x / max(uRes.y, 1.0);
            float vignette = smoothstep(1.25, 0.15, length(p));
            col = mix(bg, col, 0.55 + 0.45 * vignette);

            // film grain
            col += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.012;

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      });

      const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMaterial);
      bgMesh.frustumCulled = false;
      bgScene.add(bgMesh);

      // ── foreground: receding dot grid ──────────────────────────
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 80);
      camera.position.set(0, 2.75, 6.5);
      camera.lookAt(0, -1.7, -12);

      const cols = 86;
      const rows = 58;
      const spacing = 0.62;
      const positions = new Float32Array(cols * rows * 3);

      let i = 0;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          positions[i++] = (col - (cols - 1) / 2) * spacing;
          positions[i++] = 0;
          positions[i++] = 1.5 - row * spacing;
        }
      }

      const gridGeometry = new THREE.BufferGeometry();
      gridGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      const gridUniforms = {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
        uColor: {
          value: new THREE.Color(
            darkRef.current ? "#ededed" : "#171717"
          ),
        },
        uOpacity: { value: darkRef.current ? 0.5 : 0.32 },
      };

      const gridMaterial = new THREE.ShaderMaterial({
        uniforms: gridUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        vertexShader: /* glsl */ `
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vFade;

          void main() {
            vec3 p = position;
            float wave =
              sin(p.x * 0.55 + uTime * 0.55) * 0.5 +
              cos(p.z * 0.42 - uTime * 0.4) * 0.5;
            p.y += wave * 0.16;

            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = max(1.0, uPixelRatio * 14.0 / max(1.0, -mv.z));

            float far = clamp(-p.z / 32.0, 0.0, 1.0);
            float near = smoothstep(1.0, 5.0, -mv.z);
            vFade = (1.0 - far) * near;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          uniform float uOpacity;
          varying float vFade;

          void main() {
            float d = distance(gl_PointCoord, vec2(0.5));
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.12, d) * vFade * uOpacity;
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
      });

      const grid = new THREE.Points(gridGeometry, gridMaterial);
      grid.position.y = -2.05;
      grid.frustumCulled = false;
      scene.add(grid);

      // ── interaction ────────────────────────────────────────────
      const pointer = new THREE.Vector2(0.5, 0.5);
      const smoothPointer = new THREE.Vector2(0.5, 0.5);
      let animationFrame = 0;
      let running = false;
      let inView = true;
      let elapsed = 0;
      let last = 0;

      function onPointerMove(event: PointerEvent) {
        const rect = host.getBoundingClientRect();
        pointer.set(
          THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width, 0, 1),
          THREE.MathUtils.clamp(
            1 - (event.clientY - rect.top) / rect.height,
            0,
            1
          )
        );
      }

      function resize() {
        width = host.clientWidth || 1;
        height = host.clientHeight || 1;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        bgUniforms.uRes.value.set(width, height);
        draw();
      }

      function frame(now: number) {
        if (!running) return;
        animationFrame = requestAnimationFrame(frame);

        const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;
        last = now;
        elapsed += delta;

        smoothPointer.lerp(pointer, 0.045);
        bgUniforms.uPointer.value.copy(smoothPointer);
        bgUniforms.uTime.value = elapsed;
        gridUniforms.uTime.value = elapsed;

        camera.position.x += (smoothPointer.x - 0.5) * 0.9 * 0.04;
        camera.position.y +=
          ((2.75 + (smoothPointer.y - 0.5) * 0.25 - camera.position.y) * 0.04);
        camera.lookAt(0, -1.7, -12);

        draw();
      }

      function start() {
        if (reduceMotion || !inView || document.hidden) return;
        if (running) return;
        running = true;
        last = 0;
        animationFrame = requestAnimationFrame(frame);
      }

      function stop() {
        running = false;
        cancelAnimationFrame(animationFrame);
      }

      function draw() {
        renderer.clear(true, true, true);
        renderer.render(bgScene, bgCamera);
        renderer.clearDepth();
        renderer.render(scene, camera);
      }

      function onVisibility() {
        if (document.hidden) stop();
        else start();
      }

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);

      const intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView) start();
          else stop();
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(host);

      if (!reduceMotion) {
        host.addEventListener("pointermove", onPointerMove, {
          passive: true,
        });
        document.addEventListener("visibilitychange", onVisibility);
      }

      resize();
      if (reduceMotion) {
        draw();
      } else {
        start();
      }

      apiRef.current = {
        setDark(value) {
          bgUniforms.uDark.value = value ? 1 : 0;
          gridUniforms.uColor.value.set(value ? "#ededed" : "#171717");
          gridUniforms.uOpacity.value = value ? 0.5 : 0.32;
          draw();
        },
      };

      apiRef.current.setDark(darkRef.current);

      cleanup = () => {
        stop();
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        host.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("visibilitychange", onVisibility);
        gridGeometry.dispose();
        gridMaterial.dispose();
        bgMaterial.dispose();
        bgMesh.geometry.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        apiRef.current = null;
      };
    }

    void init();

    return () => {
      disposed = true;
      cleanup?.();
    };
    // Scene is initialised once; theme updates flow through apiRef.
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("absolute inset-0 overflow-hidden", className)}
    />
  );
}

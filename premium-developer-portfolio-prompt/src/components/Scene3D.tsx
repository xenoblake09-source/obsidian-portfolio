import { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "../lib/gsapSetup";

const ACCENT = 0xd9d9df;
const ACCENT_BRIGHT = 0xffffff;

/** Soft radial glow texture generated at runtime (no external assets). */
function makeGlowTexture(): THREE.Texture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,0.8)");
  grad.addColorStop(0.35, "rgba(214,214,220,0.3)");
  grad.addColorStop(1, "rgba(214,214,220,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Cinematic WebGL hero backdrop:
 * faceted obsidian core + electric wireframe shell + orbital rings + particle field.
 * Pauses off-screen, degrades gracefully, respects reduced motion.
 */
export default function Scene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = prefersReducedMotion();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    const isSmall = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.6 : 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.05);

    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0.4, 9);

    const group = new THREE.Group();
    scene.add(group);

    /* ---- core: dark faceted crystal ---- */
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0d0d10,
      metalness: 0.92,
      roughness: 0.3,
      flatShading: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    /* ---- wireframe shell ---- */
    const wireGeo = new THREE.IcosahedronGeometry(1.58, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: ACCENT_BRIGHT,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    group.add(wire);

    /* ---- inner energy shard ---- */
    const shardGeo = new THREE.OctahedronGeometry(0.55, 0);
    const shardMat = new THREE.MeshBasicMaterial({ color: ACCENT_BRIGHT });
    const shard = new THREE.Mesh(shardGeo, shardMat);
    group.add(shard);

    /* ---- glow sprite ---- */
    const glowTex = makeGlowTexture();
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: ACCENT,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.setScalar(7.5);
    group.add(glow);

    /* ---- orbital rings ---- */
    const rings: THREE.Mesh[] = [];
    const ringDefs = [
      { r: 2.5, tube: 0.006, color: ACCENT_BRIGHT, opacity: 0.5, tilt: [1.15, 0.2, 0.4] },
      { r: 3.05, tube: 0.004, color: 0xe6e6ea, opacity: 0.2, tilt: [1.45, -0.4, 1.1] },
      { r: 3.6, tube: 0.003, color: ACCENT, opacity: 0.26, tilt: [0.9, 0.7, -0.6] },
    ];
    for (const def of ringDefs) {
      const geo = new THREE.TorusGeometry(def.r, def.tube, 8, 180);
      const mat = new THREE.MeshBasicMaterial({
        color: def.color,
        transparent: true,
        opacity: def.opacity,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.set(def.tilt[0], def.tilt[1], def.tilt[2]);
      rings.push(ring);
      group.add(ring);
    }

    /* ---- particle atmosphere ---- */
    const COUNT = isSmall ? 700 : 1400;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const cDim = new THREE.Color(0x9d9da6);
    const cWhite = new THREE.Color(0xffffff);
    const tmp = new THREE.Color();
    for (let i = 0; i < COUNT; i++) {
      const radius = 3.4 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 1.5;
      tmp.copy(cWhite).lerp(cDim, Math.random() * 0.8);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* ---- lights ---- */
    scene.add(new THREE.AmbientLight(0x55555c, 1.3));
    const key = new THREE.PointLight(0xffffff, 220, 40);
    key.position.set(6, 4, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0xdcdce2, 90, 40);
    rim.position.set(-7, -3, 4);
    scene.add(rim);
    const under = new THREE.PointLight(0xffffff, 60, 30);
    under.position.set(0, -6, 2);
    scene.add(under);

    /* ---- interaction state ---- */
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let scrollP = 0;
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollP = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };
    if (!reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf = 0;
    let running = true;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!running) return;
      const t = clock.getElapsedTime();

      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;

      group.rotation.y = t * 0.12 + mx * 0.45;
      group.rotation.x = Math.sin(t * 0.22) * 0.08 + my * 0.3;
      wire.rotation.y = -t * 0.07;
      wire.rotation.z = t * 0.045;
      shard.rotation.y = t * 0.6;
      shard.rotation.x = t * 0.35;
      const pulse = 1 + Math.sin(t * 1.6) * 0.06;
      shard.scale.setScalar(pulse);
      glowMat.opacity = 0.42 + Math.sin(t * 1.6) * 0.1;

      rings[0].rotation.z = t * 0.18;
      rings[1].rotation.z = -t * 0.12;
      rings[2].rotation.z = t * 0.08;

      particles.rotation.y = t * 0.016;
      group.position.y = Math.sin(t * 0.55) * 0.14 - scrollP * 1.4;
      group.position.x = mx * 0.35;
      const s = 1 - scrollP * 0.25;
      group.scale.setScalar(s);
      camera.position.z = 9 + scrollP * 2.2;

      renderer.render(scene, camera);
    };

    if (reduced) {
      // Single static frame for reduced-motion users.
      group.rotation.set(0.4, 0.7, 0);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Sprite) {
          obj.geometry?.dispose();
          const mat = obj.material as THREE.Material | THREE.Material[];
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat?.dispose();
        }
      });
      glowTex.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full"
    />
  );
}

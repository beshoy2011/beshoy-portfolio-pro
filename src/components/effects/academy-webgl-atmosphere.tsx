"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

// Custom shader for volumetric-like light rays swaying on GPU
const LightRayShader = {
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    uniform float uTime;
    uniform vec3 uColor;
    void main() {
      // Fade out towards bottom (1.0 - vUv.y) and sides (sin(vUv.x * PI))
      float alpha = (1.0 - vUv.y) * sin(vUv.x * 3.14159) * 0.038;
      // Faint organic candle flicker
      alpha *= 0.82 + 0.18 * sin(uTime * 2.2 + sin(uTime * 4.1));
      gl_FragColor = vec4(uColor, alpha);
    }
  `
};

export function AcademyWebGLAtmosphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || reduce || !canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // 1. Scene setup
    const scene = new THREE.Scene();
    
    // 2. Camera setup (perspective to handle particles size attenuation)
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 30;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);

    // 4. Create particle system (Dust Motes)
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const particleCount = isMobile ? 60 : 120;
    const particlesGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Spread particles randomly in a 3D box
      const x = (Math.random() - 0.5) * 45;
      const y = (Math.random() - 0.5) * 35;
      const z = (Math.random() - 0.5) * 20 - 5; // Drift back slightly

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      // Velocities: drift slowly upwards and sway sideways
      velocities[i * 3] = (Math.random() - 0.5) * 0.4; // horizontal sway
      velocities[i * 3 + 1] = Math.random() * 0.8 + 0.3; // vertical drift
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.2; // depth drift
    }

    particlesGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Custom circular particle canvas texture
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext("2d");
    if (pCtx) {
      const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(246, 241, 230, 1)");
      grad.addColorStop(0.3, "rgba(201, 169, 98, 0.8)");
      grad.addColorStop(1, "rgba(201, 169, 98, 0)");
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(pCanvas);

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xc89b3c, // Gold highlight
      size: 1.1,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.65,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(particlesGeom, particlesMaterial);
    scene.add(particleSystem);

    // 5. Create Volumetric-like Light Shafts / Spotlights
    const rayColor = new THREE.Color("#c89b3c");
    const rayMaterial1 = new THREE.ShaderMaterial({
      vertexShader: LightRayShader.vertexShader,
      fragmentShader: LightRayShader.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: rayColor }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    const rayMaterial2 = rayMaterial1.clone();

    // Ray 1: Left swing
    const rayGeom1 = new THREE.PlaneGeometry(5, 45);
    rayGeom1.translate(0, -22.5, 0); // Translate origin to top for pivot rotation
    const rayMesh1 = new THREE.Mesh(rayGeom1, rayMaterial1);
    rayMesh1.position.set(-15, 20, -5);
    rayMesh1.rotation.z = 0.2;
    scene.add(rayMesh1);

    // Ray 2: Right swing
    const rayGeom2 = new THREE.PlaneGeometry(6, 50);
    rayGeom2.translate(0, -25, 0);
    const rayMesh2 = new THREE.Mesh(rayGeom2, rayMaterial2);
    rayMesh2.position.set(12, 22, -8);
    rayMesh2.rotation.z = -0.15;
    scene.add(rayMesh2);

    // 6. Interactive mouse coordinates & force field
    const mouse = new THREE.Vector2(999, 999);
    const targetMouse = new THREE.Vector2(999, 999);

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      // Normalize coords to [-1, 1]
      targetMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onMouseLeave = () => {
      targetMouse.set(999, 999);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });

    // 7. Animation Loop with THREE.Timer (r183 standard)
    const clock = new THREE.Clock(); // Fallback if r183 Timer isn't exported globally yet
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.1); // clamp to prevent jumps
      const elapsed = clock.getElapsedTime();

      // 7.1 Sway the light shafts
      rayMaterial1.uniforms.uTime.value = elapsed;
      rayMaterial2.uniforms.uTime.value = elapsed * 1.15;

      rayMesh1.rotation.z = 0.16 + Math.sin(elapsed * 0.25) * 0.09;
      rayMesh2.rotation.z = -0.12 + Math.sin(elapsed * 0.18 + 1.2) * 0.07;

      // 7.2 Interpolate mouse coordinates (smooth lag)
      if (targetMouse.x !== 999) {
        mouse.lerp(targetMouse, 0.08);
      } else {
        mouse.set(999, 999);
      }

      // Convert normalized screen coordinates to approximate 3D space
      const mouse3D = new THREE.Vector3(
        mouse.x * 25,
        mouse.y * 18,
        0
      );

      // 7.3 Update dust positions
      const posAttr = particlesGeom.getAttribute("position") as THREE.BufferAttribute;
      const positionsArray = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        
        // Horizontal swaying motion
        positionsArray[idx] += velocities[idx] * delta + Math.sin(elapsed * 0.5 + i) * 0.008;
        // Drift upwards
        positionsArray[idx + 1] += velocities[idx + 1] * delta;
        // Depth drift
        positionsArray[idx + 2] += velocities[idx + 2] * delta;

        // Reset particle if it goes above the bounds
        if (positionsArray[idx + 1] > 20) {
          positionsArray[idx + 1] = -20;
          positionsArray[idx] = (Math.random() - 0.5) * 45;
        }

        // Apply mouse repulsion force field if mouse is active
        if (mouse.x !== 999) {
          const px = positionsArray[idx];
          const py = positionsArray[idx + 1];
          const pz = positionsArray[idx + 2];

          const dx = px - mouse3D.x;
          const dy = py - mouse3D.y;
          const dz = pz - mouse3D.z;

          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < 48) { // Force radius
            const dist = Math.sqrt(distSq);
            const force = (1.0 - dist / 7.0) * 8.5; // Repulsion weight
            
            // Push away
            positionsArray[idx] += (dx / dist) * force * delta;
            positionsArray[idx + 1] += (dy / dist) * force * delta;
          }
        }
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Resizing handler
    const onResize = () => {
      if (!container || !camera || !renderer) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    // 9. Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      resizeObserver.disconnect();

      // Dispose of Three.js objects to release GPU memory
      particlesGeom.dispose();
      particlesMaterial.dispose();
      particleTexture.dispose();
      rayGeom1.dispose();
      rayGeom2.dispose();
      rayMaterial1.dispose();
      rayMaterial2.dispose();
      renderer.dispose();
    };
  }, [mounted, reduce]);

  if (reduce) return null;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden opacity-[0.62] dark:opacity-[0.45]"
      aria-hidden
    >
      <canvas ref={canvasRef} className="h-full w-full bg-transparent block" />
    </div>
  );
}

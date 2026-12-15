"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Cryo-EM / Architectural Molecular 3D DNA Sculpture.
 * Uses brushed platinum & smoked-obsidian physical backbone filaments,
 * fine hairline hydrogen-bond struts, and a 2,000-point volumetric atomic density cloud
 * to avoid cartoon ball-and-stick visuals.
 */
export default function MolecularDnaHero() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const w = host.clientWidth || 520;
    const h = host.clientHeight || 580;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 14.5 : 12.2);

    // Architectural studio lighting (platinum key + subtle burnished copper rim)
    scene.add(new THREE.AmbientLight(0xd8dde4, 0.45));

    const key = new THREE.DirectionalLight(0xf6f4ef, 2.2);
    key.position.set(6, 9, 8);
    scene.add(key);

    const rimSilver = new THREE.PointLight(0xc8d0d8, 2.4, 24);
    rimSilver.position.set(-7, 4, 5);
    scene.add(rimSilver);

    const rimCopper = new THREE.PointLight(0xc28e54, 1.9, 22);
    rimCopper.position.set(6, -6, 3);
    scene.add(rimCopper);

    const helix = new THREE.Group();
    helix.rotation.z = -0.18;
    scene.add(helix);

    // Authentic B-DNA geometry: 10.5 bp/turn, asymmetric major & minor grooves (~140 deg offset)
    const turns = 2.8;
    const height = 10.2;
    const radius = 1.5;
    const grooveOffset = (140 * Math.PI) / 180;
    const segments = isMobile ? 96 : 160;

    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const a = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * height;
      ptsA.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius));
      ptsB.push(
        new THREE.Vector3(
          Math.cos(a + grooveOffset) * radius,
          y,
          Math.sin(a + grooveOffset) * radius
        )
      );
    }

    const curveA = new THREE.CatmullRomCurve3(ptsA);
    const curveB = new THREE.CatmullRomCurve3(ptsB);

    // Sleek brushed-platinum & smoked-steel backbone ribbons
    const matPlatinum = new THREE.MeshPhysicalMaterial({
      color: 0xe6e2da,
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });
    const matSteel = new THREE.MeshPhysicalMaterial({
      color: 0x7b828c,
      metalness: 0.82,
      roughness: 0.28,
      clearcoat: 0.65,
    });

    helix.add(
      new THREE.Mesh(new THREE.TubeGeometry(curveA, segments, 0.044, 12, false), matPlatinum),
      new THREE.Mesh(new THREE.TubeGeometry(curveB, segments, 0.044, 12, false), matSteel)
    );

    // Fine architectural hydrogen-bond rungs (no bulky cartoon spheres)
    const rungCount = isMobile ? 28 : 42;
    const strutGeo = new THREE.CylinderGeometry(0.011, 0.011, 1, 6);
    const nodeGeo = new THREE.OctahedronGeometry(0.046, 0);
    const matStrut = new THREE.MeshStandardMaterial({
      color: 0x9ea3ab,
      metalness: 0.65,
      roughness: 0.3,
    });
    const matCopper = new THREE.MeshStandardMaterial({
      color: 0xc28e54,
      emissive: 0x2b1d0c,
      metalness: 0.75,
      roughness: 0.25,
    });

    for (let i = 1; i < rungCount; i++) {
      const t = i / rungCount;
      const pA = curveA.getPoint(t);
      const pB = curveB.getPoint(t);
      const dir = new THREE.Vector3().subVectors(pB, pA);
      const len = dir.length();

      const strut = new THREE.Mesh(strutGeo, i % 5 === 0 ? matCopper : matStrut);
      strut.scale.set(1, len, 1);
      strut.position.copy(pA).addScaledVector(dir, 0.5);
      strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      helix.add(strut);

      const nA = new THREE.Mesh(nodeGeo, i % 4 === 0 ? matCopper : matPlatinum);
      nA.position.copy(pA);
      const nB = new THREE.Mesh(nodeGeo, matSteel);
      nB.position.copy(pB);
      helix.add(nA, nB);
    }

    // Cryo-EM volumetric electron-density point cloud around the double helix
    const cloudCount = isMobile ? 900 : 2100;
    const cloudPos = new Float32Array(cloudCount * 3);
    const cloudCol = new Float32Array(cloudCount * 3);
    const cIvory = new THREE.Color(0xf2efe9);
    const cSilver = new THREE.Color(0x8a919b);
    const cCopper = new THREE.Color(0xc28e54);

    for (let i = 0; i < cloudCount; i++) {
      const t = Math.random();
      const onA = Math.random() > 0.5;
      const base = (onA ? curveA : curveB).getPoint(t);
      const spread = 0.28 + Math.random() * 0.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      cloudPos[i * 3] = base.x + Math.cos(theta) * Math.cos(phi) * spread;
      cloudPos[i * 3 + 1] = base.y + Math.sin(phi) * spread * 0.65;
      cloudPos[i * 3 + 2] = base.z + Math.sin(theta) * Math.cos(phi) * spread;

      const pick = Math.random();
      const col = pick < 0.14 ? cCopper : pick < 0.55 ? cIvory : cSilver;
      cloudCol[i * 3] = col.r;
      cloudCol[i * 3 + 1] = col.g;
      cloudCol[i * 3 + 2] = col.b;
    }

    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute("position", new THREE.BufferAttribute(cloudPos, 3));
    cloudGeo.setAttribute("color", new THREE.BufferAttribute(cloudCol, 3));
    const cloudMat = new THREE.PointsMaterial({
      size: 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    const cloud = new THREE.Points(cloudGeo, cloudMat);
    helix.add(cloud);

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let scrollY = 0;
    let inView = true;

    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = Math.min(window.scrollY / 900, 1.4);
    };
    const onResize = () => {
      if (!host) return;
      const nw = host.clientWidth || 520;
      const nh = host.clientHeight || 580;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    obs.observe(host);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      if (!inView) return;
      const t = clock.getElapsedTime();
      current.x += (target.x - current.x) * 0.045;
      current.y += (target.y - current.y) * 0.045;

      helix.rotation.y = t * (reduced ? 0.04 : 0.22) + scrollY * 1.15 + current.x * 0.35;
      helix.rotation.x = current.y * 0.18 + scrollY * 0.12;
      helix.position.y = Math.sin(t * 0.55) * 0.12 - scrollY * 0.35;

      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      strutGeo.dispose();
      nodeGeo.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      matPlatinum.dispose();
      matSteel.dispose();
      matStrut.dispose();
      matCopper.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  if (fallback) {
    return (
      <div className="flex h-full w-full items-center justify-center opacity-50">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9EA3AB]">
          B-DNA · 10.5 BP / TURN
        </span>
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      aria-label="Cryo-EM architectural 3D DNA double helix visualization"
      className="relative h-full min-h-[380px] w-full cursor-grab active:cursor-grabbing"
    />
  );
}

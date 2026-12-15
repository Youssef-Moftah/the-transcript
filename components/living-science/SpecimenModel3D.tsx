"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { Specimen, SpecimenHotspot, SpecimenId } from "@/lib/specimens";

interface CanvasProps {
  specimen: Specimen;
  expanded: boolean;
  selectedHotspotId: string | null;
  showLabels: boolean;
  resetSignal: number;
  onSelectHotspot: (id: string) => void;
}

/* ============================================================
   ARCHITECTURAL CRYO-EM MATERIALS (Platinum, Steel, Copper, Glass)
   ============================================================ */
function useSpecimenMaterials(accentHex: string) {
  return useMemo(() => {
    return {
      platinum: new THREE.MeshPhysicalMaterial({
        color: 0xe6e2da,
        metalness: 0.72,
        roughness: 0.22,
        clearcoat: 0.9,
        clearcoatRoughness: 0.14,
      }),
      steel: new THREE.MeshPhysicalMaterial({
        color: 0x7a818b,
        metalness: 0.82,
        roughness: 0.28,
        clearcoat: 0.6,
      }),
      copper: new THREE.MeshStandardMaterial({
        color: new THREE.Color(accentHex || "#C28E54"),
        emissive: new THREE.Color(accentHex || "#C28E54").multiplyScalar(0.18),
        metalness: 0.78,
        roughness: 0.24,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: 0xd9dde2,
        transparent: true,
        opacity: 0.19,
        roughness: 0.12,
        metalness: 0.1,
        transmission: 0.35,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      membrane: new THREE.MeshPhysicalMaterial({
        color: 0x262a31,
        metalness: 0.45,
        roughness: 0.35,
        side: THREE.DoubleSide,
      }),
    };
  }, [accentHex]);
}

/* ============================================================
   MODULAR 3D SPECIMEN GEOMETRIES (01 – 08)
   ============================================================ */
function DnaGeometry({ mats }: { mats: ReturnType<typeof useSpecimenMaterials> }) {
  const { tubeA, tubeB, rungs, cloudGeo } = useMemo(() => {
    const turns = 2.75;
    const height = 8.4;
    const radius = 1.42;
    const groove = (140 * Math.PI) / 180;
    const segs = 130;
    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * height;
      ptsA.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius));
      ptsB.push(new THREE.Vector3(Math.cos(a + groove) * radius, y, Math.sin(a + groove) * radius));
    }
    const cA = new THREE.CatmullRomCurve3(ptsA);
    const cB = new THREE.CatmullRomCurve3(ptsB);
    const tA = new THREE.TubeGeometry(cA, segs, 0.042, 10, false);
    const tB = new THREE.TubeGeometry(cB, segs, 0.042, 10, false);

    const rungList: { pos: THREE.Vector3; quat: THREE.Quaternion; len: number; accent: boolean }[] = [];
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 1; i < 36; i++) {
      const f = i / 36;
      const pA = cA.getPoint(f);
      const pB = cB.getPoint(f);
      const dir = new THREE.Vector3().subVectors(pB, pA);
      const len = dir.length();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
      rungList.push({ pos: pA.clone().addScaledVector(dir, 0.5), quat, len, accent: i % 5 === 0 });
    }

    // Cryo-EM atomic density cloud
    const count = 1400;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const f = Math.random();
      const base = (Math.random() > 0.5 ? cA : cB).getPoint(f);
      const r = 0.25 + Math.random() * 0.42;
      const th = Math.random() * Math.PI * 2;
      const ph = (Math.random() - 0.5) * Math.PI;
      pos[i * 3] = base.x + Math.cos(th) * Math.cos(ph) * r;
      pos[i * 3 + 1] = base.y + Math.sin(ph) * r * 0.6;
      pos[i * 3 + 2] = base.z + Math.sin(th) * Math.cos(ph) * r;
    }
    const cg = new THREE.BufferGeometry();
    cg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return { tubeA: tA, tubeB: tB, rungs: rungList, cloudGeo: cg };
  }, []);

  return (
    <group rotation={[0, 0, -0.16]}>
      <mesh geometry={tubeA} material={mats.platinum} />
      <mesh geometry={tubeB} material={mats.steel} />
      {rungs.map((r, i) => (
        <mesh
          key={i}
          position={r.pos}
          quaternion={r.quat}
          scale={[1, r.len, 1]}
          material={r.accent ? mats.copper : mats.steel}
        >
          <cylinderGeometry args={[0.011, 0.011, 1, 6]} />
        </mesh>
      ))}
      <points geometry={cloudGeo}>
        <pointsMaterial size={0.026} color="#d8dde4" transparent opacity={0.55} depthWrite={false} />
      </points>
    </group>
  );
}

function ProteinGeometry({ mats }: { mats: ReturnType<typeof useSpecimenMaterials> }) {
  const { helixTube, sheetRibbon, loopTube } = useMemo(() => {
    const hPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const a = t * Math.PI * 8;
      hPts.push(new THREE.Vector3(-1.35 + Math.cos(a) * 0.52, (t - 0.5) * 4.4, Math.sin(a) * 0.52));
    }
    const lPts: THREE.Vector3[] = [
      new THREE.Vector3(-1.35, 2.2, 0),
      new THREE.Vector3(-0.3, 2.5, 0.8),
      new THREE.Vector3(0.4, 1.3, 0.9),
      new THREE.Vector3(1.2, 1.6, 0.2),
      new THREE.Vector3(1.4, -1.6, 0.1),
      new THREE.Vector3(0.1, -2.1, -0.6),
      new THREE.Vector3(-1.35, -2.2, 0),
    ];
    const sPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 36; i++) {
      const t = i / 36;
      sPts.push(new THREE.Vector3(1.25 + Math.sin(t * Math.PI * 6) * 0.14, (t - 0.5) * 3.8, 0.25 + Math.cos(t * Math.PI * 3) * 0.22));
    }
    return {
      helixTube: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hPts), 96, 0.09, 12, false),
      sheetRibbon: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sPts), 64, 0.13, 4, false),
      loopTube: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lPts), 80, 0.045, 10, false),
    };
  }, []);

  return (
    <group>
      <mesh geometry={helixTube} material={mats.platinum} />
      <mesh geometry={sheetRibbon} material={mats.steel} />
      <mesh geometry={loopTube} material={mats.steel} />
      {/* Catalytic active-site cleft */}
      <mesh position={[0.05, 0.25, 0.82]} material={mats.copper}>
        <octahedronGeometry args={[0.34, 1]} />
      </mesh>
      <mesh position={[0.05, 0.25, 0.82]} rotation={[0.5, 0.5, 0]} material={mats.copper}>
        <torusGeometry args={[0.55, 0.018, 10, 48]} />
      </mesh>
    </group>
  );
}

function CellGeometry({ mats }: { mats: ReturnType<typeof useSpecimenMaterials> }) {
  return (
    <group>
      {/* Cutaway glass plasma membrane hemisphere */}
      <mesh material={mats.glass} rotation={[0, -0.5, 0]}>
        <sphereGeometry args={[2.65, 48, 32, 0, Math.PI * 1.45]} />
      </mesh>
      <mesh material={mats.steel} rotation={[0, -0.5, 0]}>
        <torusGeometry args={[2.65, 0.02, 12, 64]} />
      </mesh>
      {/* Nucleus + Nucleolus */}
      <mesh position={[0, 0.3, 0]} material={mats.platinum}>
        <sphereGeometry args={[0.92, 36, 36]} />
      </mesh>
      <mesh position={[0.18, 0.42, 0.22]} material={mats.copper}>
        <sphereGeometry args={[0.34, 24, 24]} />
      </mesh>
      {/* ER / Golgi concentric arcs */}
      {[-1.35, -1.65, -1.92].map((x, idx) => (
        <mesh key={idx} position={[x * 0.72, -0.45 - idx * 0.14, 0.5]} rotation={[0.4, 0.5, idx * 0.2]} material={mats.steel}>
          <torusGeometry args={[0.65 + idx * 0.16, 0.055, 12, 36, Math.PI * 0.85]} />
        </mesh>
      ))}
      {/* Mitochondria capsules */}
      {[
        [1.45, -0.75, 0.5],
        [1.1, 1.35, -0.6],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0.6, i, 0.4]} material={mats.copper}>
          <capsuleGeometry args={[0.2, 0.55, 8, 16]} />
        </mesh>
      ))}
    </group>
  );
}

function NeuronGeometry({ mats }: { mats: ReturnType<typeof useSpecimenMaterials> }) {
  const pulseRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const p = (clock.getElapsedTime() * 0.55) % 1;
    pulseRef.current.position.x = -2.0 + p * 5.2;
  });

  const branches = [
    [-3.6, 1.4, 0.2],
    [-3.5, 0.4, -0.8],
    [-3.4, -0.9, 0.6],
    [-2.9, 1.7, -0.4],
    [-2.8, -1.4, -0.3],
  ];

  return (
    <group>
      {/* Soma */}
      <mesh position={[-2.4, 0.2, 0]} material={mats.platinum}>
        <icosahedronGeometry args={[0.72, 2]} />
      </mesh>
      {/* Dendritic branches */}
      {branches.map(([bx, by, bz], i) => {
        const start = new THREE.Vector3(-2.4, 0.2, 0);
        const end = new THREE.Vector3(bx, by, bz);
        const dir = new THREE.Vector3().subVectors(end, start);
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        return (
          <mesh key={i} position={start.clone().addScaledVector(dir, 0.5)} quaternion={quat} material={mats.steel}>
            <cylinderGeometry args={[0.025, 0.09, dir.length(), 8]} />
          </mesh>
        );
      })}
      {/* Axon core */}
      <mesh position={[0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.steel}>
        <cylinderGeometry args={[0.055, 0.055, 5.6, 12]} />
      </mesh>
      {/* Myelin Sheath segments separated by Nodes of Ranvier */}
      {[-1.1, 0.0, 1.1, 2.2].map((x, idx) => (
        <mesh key={idx} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.platinum}>
          <capsuleGeometry args={[0.22, 0.52, 8, 20]} />
        </mesh>
      ))}
      {/* Travelling Action Potential Pulse */}
      <mesh ref={pulseRef} position={[-2, 0, 0]} material={mats.copper}>
        <sphereGeometry args={[0.16, 16, 16]} />
      </mesh>
      {/* Synaptic Axon Terminals */}
      {[
        [3.4, 0.55, 0.2],
        [3.5, -0.15, -0.35],
        [3.3, -0.65, 0.3],
      ].map(([tx, ty, tz], i) => (
        <mesh key={i} position={[tx, ty, tz]} material={mats.copper}>
          <sphereGeometry args={[0.16, 16, 16]} />
        </mesh>
      ))}
    </group>
  );
}

function MitochondrionGeometry({ mats }: { mats: ReturnType<typeof useSpecimenMaterials> }) {
  const cristaeTube = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const x = (t - 0.5) * 4.0;
      const y = Math.sin(t * Math.PI * 9) * 0.65;
      const z = Math.cos(t * Math.PI * 5) * 0.25;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.075, 10, false);
  }, []);

  return (
    <group rotation={[0.25, 0.2, 0.1]}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={mats.glass}>
        <capsuleGeometry args={[1.25, 2.9, 16, 36]} />
      </mesh>
      <mesh geometry={cristaeTube} material={mats.platinum} />
      {/* Circular mtDNA ring */}
      <mesh position={[1.2, -0.2, 0.35]} rotation={[0.8, 0.3, 0]} material={mats.copper}>
        <torusGeometry args={[0.35, 0.025, 10, 40]} />
      </mesh>
      {/* ATP Synthase stalks */}
      {[-1.2, -0.4, 0.4].map((x, i) => (
        <mesh key={i} position={[x, 0.25, 0.45]} material={mats.copper}>
          <octahedronGeometry args={[0.14, 0]} />
        </mesh>
      ))}
    </group>
  );
}

function RibosomeGeometry({ mats }: { mats: ReturnType<typeof useSpecimenMaterials> }) {
  const mrnaTube = useMemo(() => {
    const pts = [
      new THREE.Vector3(-3.2, -0.4, 0.6),
      new THREE.Vector3(-1.0, -0.32, 0.75),
      new THREE.Vector3(1.0, -0.38, 0.7),
      new THREE.Vector3(3.2, -0.2, 0.4),
    ];
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.045, 8, false);
  }, []);

  return (
    <group>
      {/* Large Subunit */}
      <mesh position={[0, 0.75, 0]} scale={[1.35, 1.0, 1.05]} material={mats.platinum}>
        <sphereGeometry args={[1.25, 36, 28]} />
      </mesh>
      {/* Small Subunit */}
      <mesh position={[0.1, -0.85, 0.15]} scale={[1.2, 0.72, 0.95]} material={mats.steel}>
        <sphereGeometry args={[1.05, 32, 24]} />
      </mesh>
      {/* mRNA Strand */}
      <mesh geometry={mrnaTube} material={mats.copper} />
      {/* A / P / E tRNA docks */}
      {[-0.45, 0.1, 0.65].map((x, i) => (
        <mesh key={i} position={[x, 0.05, 0.8]} rotation={[0, 0, i * 0.12]} material={i === 1 ? mats.copper : mats.platinum}>
          <capsuleGeometry args={[0.09, 0.45, 6, 12]} />
        </mesh>
      ))}
    </group>
  );
}

function VirusGeometry({ mats }: { mats: ReturnType<typeof useSpecimenMaterials> }) {
  const spikes = useMemo(() => {
    const out: { pos: THREE.Vector3; quat: THREE.Quaternion }[] = [];
    const up = new THREE.Vector3(0, 1, 0);
    const phi = Math.PI * (3 - Math.sqrt(5));
    const count = 28;
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const dir = new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).normalize();
      out.push({
        pos: dir.clone().multiplyScalar(1.92),
        quat: new THREE.Quaternion().setFromUnitVectors(up, dir),
      });
    }
    return out;
  }, []);

  return (
    <group>
      {/* Lipid Envelope */}
      <mesh material={mats.glass}>
        <sphereGeometry args={[1.72, 40, 32]} />
      </mesh>
      {/* Icosahedral Capsid Core */}
      <mesh material={mats.steel}>
        <icosahedronGeometry args={[1.18, 1]} />
      </mesh>
      {/* Trimeric Surface Spikes */}
      {spikes.map((s, i) => (
        <group key={i} position={s.pos} quaternion={s.quat}>
          <mesh position={[0, -0.1, 0]} material={mats.platinum}>
            <cylinderGeometry args={[0.04, 0.06, 0.38, 8]} />
          </mesh>
          <mesh position={[0, 0.14, 0]} material={i % 3 === 0 ? mats.copper : mats.platinum}>
            <coneGeometry args={[0.16, 0.22, 6]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ChloroplastGeometry({ mats }: { mats: ReturnType<typeof useSpecimenMaterials> }) {
  return (
    <group rotation={[0.3, 0.2, 0]}>
      {/* Lenticular double envelope */}
      <mesh scale={[1.55, 0.85, 1.05]} material={mats.glass}>
        <sphereGeometry args={[1.95, 42, 30]} />
      </mesh>
      {/* Thylakoid Grana Stacks */}
      {[-1.2, -0.1, 1.05].map((x, stackIdx) => (
        <group key={stackIdx} position={[x, -0.1, (stackIdx - 1) * 0.25]}>
          {[0, 1, 2, 3, 4].map((layer) => (
            <mesh key={layer} position={[0, (layer - 2) * 0.17, 0]} material={layer === 2 ? mats.copper : mats.platinum}>
              <cylinderGeometry args={[0.42, 0.42, 0.09, 28]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Stroma Lamellae */}
      <mesh position={[0, -0.08, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.steel}>
        <cylinderGeometry args={[0.028, 0.028, 2.5, 8]} />
      </mesh>
    </group>
  );
}

function SpecimenMesh({ id, mats }: { id: SpecimenId; mats: ReturnType<typeof useSpecimenMaterials> }) {
  switch (id) {
    case "dna":
      return <DnaGeometry mats={mats} />;
    case "protein":
      return <ProteinGeometry mats={mats} />;
    case "cell":
      return <CellGeometry mats={mats} />;
    case "neuron":
      return <NeuronGeometry mats={mats} />;
    case "mitochondrion":
      return <MitochondrionGeometry mats={mats} />;
    case "ribosome":
      return <RibosomeGeometry mats={mats} />;
    case "virus":
      return <VirusGeometry mats={mats} />;
    case "chloroplast":
      return <ChloroplastGeometry mats={mats} />;
  }
}

/* ============================================================
   INTERACTIVE CAMERA RIG + HOTSPOTS + AUTO-BREATHING MOTION
   ============================================================ */
function SceneContent({
  specimen,
  expanded,
  selectedHotspotId,
  showLabels,
  resetSignal,
  onSelectHotspot,
}: CanvasProps) {
  const mats = useSpecimenMaterials(specimen.accentHex);
  const groupRef = useRef<THREE.Group>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const controlsRef = useRef<any>(null);
  const { camera, pointer } = useThree();

  const desiredPos = useRef(new THREE.Vector3(...specimen.defaultCamera));
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0));
  const animatingCamera = useRef(false);

  const selectedHotspot: SpecimenHotspot | undefined = specimen.hotspots.find(
    (h) => h.id === selectedHotspotId
  );

  // Smoothly focus camera when a hotspot is selected or reset is triggered
  useEffect(() => {
    if (expanded && selectedHotspot) {
      desiredPos.current.set(...selectedHotspot.cameraPos);
      desiredTarget.current.set(...selectedHotspot.cameraTarget);
      animatingCamera.current = true;
    } else {
      desiredPos.current.set(...specimen.defaultCamera);
      desiredTarget.current.set(0, 0, 0);
      animatingCamera.current = true;
    }
  }, [specimen, expanded, selectedHotspot, resetSignal]);

  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      if (!expanded) {
        groupRef.current.rotation.y = t * 0.22 + pointer.x * 0.35;
        groupRef.current.rotation.x = pointer.y * 0.18;
        groupRef.current.position.y = Math.sin(t * 0.65) * 0.1;
      } else {
        groupRef.current.position.y = Math.sin(t * 0.55) * 0.04;
      }
    }

    if (animatingCamera.current) {
      camera.position.lerp(desiredPos.current, Math.min(1, dt * 4.5));
      if (controlsRef.current) {
        controlsRef.current.target.lerp(desiredTarget.current, Math.min(1, dt * 4.5));
        controlsRef.current.update();
      } else {
        camera.lookAt(desiredTarget.current);
      }
      if (camera.position.distanceTo(desiredPos.current) < 0.06) {
        animatingCamera.current = false;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.48} color="#d8dde4" />
      <directionalLight position={[6, 9, 8]} intensity={2.1} color="#f6f4ef" />
      <pointLight position={[-7, 4, 5]} intensity={2.2} distance={24} color="#c8d0d8" />
      <pointLight position={[6, -6, 4]} intensity={1.8} distance={22} color={specimen.accentHex} />

      <group ref={groupRef}>
        <SpecimenMesh id={specimen.id} mats={mats} />

        {/* Interactive 3D Hotspots (shown in expanded Explorer mode) */}
        {expanded &&
          specimen.hotspots.map((h, idx) => {
            const active = h.id === selectedHotspotId;
            return (
              <group key={h.id} position={h.position}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectHotspot(h.id);
                  }}
                >
                  <sphereGeometry args={[active ? 0.15 : 0.1, 16, 16]} />
                  <meshBasicMaterial color={active ? "#F2EFE9" : specimen.accentHex} />
                </mesh>

                {showLabels && (
                  <Html center distanceFactor={10} style={{ pointerEvents: "auto" }}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectHotspot(h.id);
                      }}
                      className={`group flex items-center gap-1.5 whitespace-nowrap border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md transition-all ${
                        active
                          ? "border-[#C28E54] bg-[#090A0C]/95 text-[#F2EFE9] shadow-lg"
                          : "border-[#F2EFE9]/25 bg-[#090A0C]/75 text-[#D2D6DC] hover:border-[#C28E54] hover:text-[#F2EFE9]"
                      }`}
                    >
                      <span className="text-[#C28E54]">0{idx + 1}</span>
                      <span>{h.name}</span>
                    </button>
                  </Html>
                )}
              </group>
            );
          })}
      </group>

      {expanded && (
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.07}
          minDistance={3.2}
          maxDistance={18}
          onStart={() => {
            animatingCamera.current = false;
          }}
        />
      )}
    </>
  );
}

export default function SpecimenModel3D(props: CanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: props.specimen.defaultCamera, fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <SceneContent {...props} />
    </Canvas>
  );
}

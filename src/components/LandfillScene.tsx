import { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, CameraControls, ContactShadows, Environment, Grid, Float } from '@react-three/drei';
import * as THREE from 'three';

const PORTALS = {
  HOME: { position: [0, 20, 40], target: [0, 0, 0] },
  TIPPING_FLOOR: { position: [-20, 10, 15], target: [-20, 2, 0] },
  SALVAGE_YARD: { position: [20, 8, 15], target: [20, 2, 0] },
  LEACHATE_LOUNGE: { position: [-10, 6, -10], target: [-15, 0, -20] },
  COMPACTOR: { position: [15, 8, -5], target: [20, 2, -15] },
};

function TippingFloor() {
  return (
    <group position={[-20, 0, 0]}>
      {/* Giant pile of random scrap instead of just a cone */}
      {Array.from({ length: 40 }).map((_, i) => {
        const x = (Math.random() - 0.5) * 12;
        const y = Math.random() * 6;
        const z = (Math.random() - 0.5) * 12;
        // Shape pile like a mound
        if (x*x + z*z > (6 - y)*(6 - y) * 2) return null;
        
        const isBox = Math.random() > 0.5;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
            {isBox ? <boxGeometry args={[1.5, 1.5, 1.5]} /> : <dodecahedronGeometry args={[1]} />}
            <meshStandardMaterial color={Math.random() > 0.5 ? "#2b2b2b" : "#4a3c31"} roughness={0.8} />
          </mesh>
        );
      })}
      
      {/* Conveyor Belt */}
      <group position={[5, 4, 8]} rotation={[-Math.PI / 6, -Math.PI/6, 0]}>
        <mesh>
          <boxGeometry args={[3, 15, 0.5]} />
          <meshStandardMaterial color="#b7410e" roughness={0.6} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.3]}>
          <boxGeometry args={[2.8, 15.1, 0.1]} />
          <meshStandardMaterial color="#111" roughness={0.9} />
        </mesh>
      </group>
      
      <pointLight color="#ffaa00" position={[0, 10, 0]} intensity={2} distance={20} />
    </group>
  );
}

function SalvageYard() {
  return (
    <group position={[20, 0, 0]}>
      {/* Neatly stacked crushed cubes */}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = (i % 3) * 2.5 - 2.5;
        const y = Math.floor((i % 9) / 3) * 2.5 + 1.25;
        const z = Math.floor(i / 9) * 2.5 - 1.25;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[0, (Math.random() - 0.5) * 0.1, 0]}>
            <boxGeometry args={[2.2, 2.2, 2.2]} />
            <meshStandardMaterial 
              color={i % 4 === 0 ? "#b7410e" : i % 3 === 0 ? "#3a4a5a" : "#555"} 
              metalness={0.9} 
              roughness={0.2} 
            />
            {/* Wireframe overlay to make it look technical/scrap-like */}
            <mesh scale={1.01}>
              <boxGeometry args={[2.2, 2.2, 2.2]} />
              <meshBasicMaterial color="#000" wireframe />
            </mesh>
          </mesh>
        );
      })}
      <pointLight color="#ffeb3b" position={[0, 8, 5]} intensity={2} distance={25} />
    </group>
  );
}

function LeachateLounge() {
  return (
    <group position={[-15, 0, -20]}>
      {/* Rusted structure holding the lounge */}
      <mesh position={[0, 4, 0]}>
        <boxGeometry args={[14, 8, 12]} />
        <meshStandardMaterial color="#1f1a17" roughness={0.9} />
        <mesh scale={1.01}>
           <boxGeometry args={[14, 8, 12]} />
           <meshBasicMaterial color="#39ff14" wireframe transparent opacity={0.1} />
        </mesh>
      </mesh>
      
      {/* Front cutout */}
      <mesh position={[0, 3, 6]}>
        <boxGeometry args={[8, 4, 1]} />
        <meshBasicMaterial color="#050805" />
      </mesh>

      {/* Toxic Pool */}
      <mesh position={[0, 0.2, 10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={0.6} transparent opacity={0.9} />
      </mesh>
      
      {/* Floating Oil Drums in pool */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-3, 0.5, 9]} rotation={[Math.PI / 3, 0, Math.random()]}>
          <cylinderGeometry args={[0.8, 0.8, 1.8, 16]} />
          <meshStandardMaterial color="#b7410e" />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.3}>
        <mesh position={[2, 0.4, 12]} rotation={[-Math.PI / 4, 0, Math.random()]}>
          <cylinderGeometry args={[0.8, 0.8, 1.8, 16]} />
          <meshStandardMaterial color="#2b2b2b" />
        </mesh>
      </Float>

      <pointLight color="#39ff14" position={[0, 3, 10]} intensity={4} distance={20} />
    </group>
  );
}

function Compactor() {
  return (
    <group position={[20, 0, -15]}>
      {/* Base platform */}
      <mesh position={[0, 0.5, 0]}>
         <boxGeometry args={[12, 1, 10]} />
         <meshStandardMaterial color="#222" />
      </mesh>
      
      {/* Giant pressing plates */}
      <mesh position={[-4, 5, 0]}>
        <boxGeometry args={[1.5, 8, 8]} />
        <meshStandardMaterial color="#ffcc00" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[4, 5, 0]}>
        <boxGeometry args={[1.5, 8, 8]} />
        <meshStandardMaterial color="#ffcc00" metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Compactor Mechanism arms */}
      <mesh position={[-6, 5, 0]} rotation={[0, 0, Math.PI / 2]}>
         <cylinderGeometry args={[0.5, 0.5, 4]} />
         <meshStandardMaterial color="#555" metalness={0.8} />
      </mesh>
      <mesh position={[6, 5, 0]} rotation={[0, 0, Math.PI / 2]}>
         <cylinderGeometry args={[0.5, 0.5, 4]} />
         <meshStandardMaterial color="#555" metalness={0.8} />
      </mesh>

      {/* Crushed block in the middle */}
      <mesh position={[0, 4, 0]}>
        <boxGeometry args={[6.5, 6, 6]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>
      
      <pointLight color="#ff0044" position={[0, 10, 0]} intensity={2} distance={15} />
    </group>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[200, 200, 64, 64]} />
      <meshStandardMaterial color="#1a1714" roughness={1} />
    </mesh>
  );
}

function Debris() {
  const ref = useRef<THREE.Group>(null);
  
  const pieces = Array.from({ length: 80 }).map((_, i) => {
    let x = (Math.random() - 0.5) * 100;
    let z = (Math.random() - 0.5) * 100;
    
    // Clear center path slightly
    if (Math.abs(x) < 10 && Math.abs(z) < 10) x += 15 * Math.sign(x || 1);
    
    const scale = Math.random() * 1.5 + 0.5;
    return (
      <mesh key={i} position={[x, scale / 2, z]} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
        <boxGeometry args={[scale, scale * (Math.random() + 0.2), scale]} />
        <meshStandardMaterial 
          color={Math.random() > 0.8 ? "#b7410e" : Math.random() > 0.5 ? "#2b2b2b" : "#444"} 
          roughness={0.9} 
          metalness={Math.random() * 0.5}
        />
      </mesh>
    );
  });

  return <group ref={ref}>{pieces}</group>;
}

function CameraRig({ view }: { view: string }) {
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    if (controlsRef.current && view) {
      const targetView = PORTALS[view as keyof typeof PORTALS] || PORTALS.HOME;
      controlsRef.current.setLookAt(
        targetView.position[0], targetView.position[1], targetView.position[2],
        targetView.target[0], targetView.target[1], targetView.target[2],
        true
      );
    }
  }, [view]);

  return <CameraControls ref={controlsRef} makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} maxDistance={80} minDistance={5} smoothTime={0.8} />;
}

export function LandfillScene({ currentView, setView }: { currentView: string, setView: (v: string) => void }) {
  return (
    <Canvas shadows camera={{ position: PORTALS.HOME.position, fov: 60 }}>
      {/* Environment for nice metal reflections */}
      <Environment preset="city" blur={0.8} />
      
      {/* Atmosphere */}
      <color attach="background" args={['#080a08']} />
      <fog attach="fog" args={['#080a08', 20, 80]} />
      
      {/* Toxic Fog / Clouds */}
      <Cloud position={[-10, 15, -10]} opacity={0.3} speed={0.2} segments={20} color="#2cc90e" />
      <Cloud position={[10, 18, 10]} opacity={0.2} speed={0.1} segments={20} color="#3d1404" />
      <Cloud position={[0, 25, -20]} opacity={0.4} speed={0.15} segments={30} color="#111" />
      
      {/* Lighting */}
      <ambientLight intensity={0.4} color="#aaccff" />
      <directionalLight castShadow position={[20, 30, 10]} intensity={1.5} shadow-mapSize={[2048, 2048]} color="#ffddaa" />
      
      {/* Global Methane glow */}
      <pointLight color="#39ff14" intensity={0.3} position={[0, 30, 0]} distance={100} />
      
      <CameraRig view={currentView} />
      
      <TippingFloor />
      <SalvageYard />
      <LeachateLounge />
      <Compactor />
      
      <Debris />
      <Ground />
      
      {/* Grid to give it that "digital clubhouse" feel */}
      <Grid position={[0, 0.05, 0]} args={[200, 200]} cellColor="#111" sectionColor="#39ff14" sectionSize={5} fadeDistance={60} cellThickness={0.5} sectionThickness={1} opacity={0.5} />
      
      <ContactShadows position={[0, 0, 0]} opacity={0.8} scale={100} blur={2} far={10} color="#000" />
    </Canvas>
  );
}

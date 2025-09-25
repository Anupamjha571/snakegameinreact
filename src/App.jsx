// src/ThreeScene.jsx
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function Box() {
  return (
    <mesh rotation={[0, 2, 4]} >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

export default function ThreeScene() {
  return (
    <Canvas style={{ height: '100vh' }}>
      <ambientLight />
      <pointLight scale={0.03} position={[10, 10, 10]} />
      <Box />
      <OrbitControls />
    </Canvas>
  );
}

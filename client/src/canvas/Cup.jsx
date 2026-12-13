import React, { useMemo, useRef } from "react";
import { easing } from "maath";
import { useSnapshot } from "valtio";
import { useFrame, useLoader } from "@react-three/fiber";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { Decal, useTexture } from "@react-three/drei";

import state from "../store";

// The model is in centimetres (about 177 units tall, Y up, handle towards +Z).
const CUP_SCALE = 0.0017; // about 0.3 scene units tall, half the shirt's height
const CUP_OFFSET = [0, -0.15, 0]; // vertically centred (left/right is set in canvas/index.jsx)
const CUP_ROTATION = [0, -Math.PI / 2, 0]; // handle points outwards (left)
// White 1337 logo on the side of the cup that faces the camera.
// Values are in the model's own units: the outer wall is ~60.7 from the centre.
const LOGO_POSITION = [60.7, 95, 0];
const LOGO_ROTATION = [0, Math.PI / 2, 0];
const LOGO_SCALE = [70, 18.7, 40]; // keeps the logo's 3.75:1 shape

const Cup = () => {
  const snap = useSnapshot(state);
  const material = useRef();

  const obj = useLoader(OBJLoader, "/cup/Cup.obj");
  const logoTexture = useTexture("/1337-logo-white.svg");
  const geometry = useMemo(() => {
    let found = null;
    obj.traverse((child) => {
      if (!found && child.isMesh) found = child.geometry;
    });
    return found;
  }, [obj]);

  useFrame((_, delta) => {
    easing.dampC(material.current.color, snap.color, 0.25, delta);
  });

  if (!geometry) return null;

  return (
    <group position={CUP_OFFSET}>
      <mesh
        castShadow
        geometry={geometry}
        rotation={CUP_ROTATION}
        scale={CUP_SCALE}
      >
        <meshStandardMaterial ref={material} roughness={0.35} metalness={0.1} />
        <Decal
          position={LOGO_POSITION}
          rotation={LOGO_ROTATION}
          scale={LOGO_SCALE}
          map={logoTexture}
          mapAnisotropy={16}
        />
      </mesh>
    </group>
  );
};

export default Cup;

import React from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Center } from "@react-three/drei";

import Shirt from "./Shirt";
import Cup from "./Cup";
import Backdrop from "./Backdrop";
import CameraRig from "./CameraRig";
import Focusable, { SLOTS } from "./Focusable";

const CanvasModel = () => {
  return (
    <Canvas
      shadows
      camera={{ postion: [0, 0, 0], fov: 35 }}
      gl={{ preserveDrawingBuffer: true }}
      className="w-full max-w-full h-full transition-all ease-in"
    >
      <ambientLight intensity={0.5} />
      <Environment preset="city" />

      <CameraRig>
        <Backdrop />
        <Focusable id="shirt" slot={SLOTS.middle}>
          <Center>
            <Shirt />
          </Center>
        </Focusable>
        <Focusable id="cup" slot={SLOTS.left} homeOnly>
          <Cup />
        </Focusable>
      </CameraRig>
    </Canvas>
  );
};

export default CanvasModel;

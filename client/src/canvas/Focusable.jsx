import React, { useEffect, useRef, useState } from "react";
import { easing } from "maath";
import { useSnapshot } from "valtio";
import { useFrame } from "@react-three/fiber";

import state from "../store";

// Where things sit across the screen, as a fraction of its width (0 = left edge).
// The lanyard card (a separate layer in pages/Home.jsx) uses the same fractions.
export const SLOTS = { left: 0.2, middle: 0.5, right: 0.8 };
export const FOCUS_SLOT = SLOTS.left; // a clicked item slides here

const WIDE_SCREEN = 1280; // Tailwind's xl breakpoint, as used for the lanyard

export const useIsWideScreen = () => {
  const [wide, setWide] = useState(() => window.innerWidth >= WIDE_SCREEN);
  useEffect(() => {
    const onResize = () => setWide(window.innerWidth >= WIDE_SCREEN);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return wide;
};

// Wraps a 3D item on the home page: clicking it selects it, it slides to the
// focus slot when selected, and it shrinks away while another item is selected.
const Focusable = ({ id, slot, homeOnly = false, children }) => {
  const snap = useSnapshot(state);
  const group = useRef();
  const wide = useIsWideScreen();

  const focused = snap.selected === id;
  const shown =
    (!homeOnly || (snap.intro && wide)) &&
    (snap.selected === null || focused);
  const selectable = snap.intro && snap.selected === null;

  useFrame((three, delta) => {
    const { width } = three.viewport.getCurrentViewport(three.camera, [0, 0, 0]);
    const fraction = focused ? FOCUS_SLOT : slot;
    easing.damp3(group.current.position, [(fraction - 0.5) * width, 0, 0], 0.25, delta);
    const s = shown ? 1 : 0;
    easing.damp3(group.current.scale, [s, s, s], 0.25, delta);
    group.current.visible = group.current.scale.x > 0.01;
  });

  return (
    <group
      ref={group}
      scale={homeOnly ? 0 : 1}
      onClick={(event) => {
        event.stopPropagation();
        // read the live state, not the snapshot: a click on the lanyard card
        // lying over this item has just selected the card, and that must win.
        // event.delta > 4 means the mouse was dragged (e.g. the card), not clicked.
        if (event.delta > 4) return;
        if (state.intro && state.selected === null && shown) {
          state.selected = id;
          document.body.style.cursor = "";
        }
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        if (selectable && shown) document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      {children}
    </group>
  );
};

export default Focusable;

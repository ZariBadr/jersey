import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSnapshot } from "valtio";
import state from "../store";
import Lanyard from "../components/Lanyard/Lanyard";
import { CustomButton } from "../components";
import { SLOTS, FOCUS_SLOT } from "../canvas/Focusable";
import { slideAnimation, fadeAnimation } from "../config/motion";

const lanyardAnimation = {
  initial: { opacity: 0, y: -100 },
  animate: { opacity: 1, y: 0, transition: { type: "spring", duration: 0.8 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

const Home = () => {
  const snap = useSnapshot(state);
  const lanyardFocused = snap.selected === "lanyard";
  const showLanyard = snap.intro && (snap.selected === null || lanyardFocused);

  return (
    <>
      <AnimatePresence>
        {snap.intro && (
          <motion.section key="home" className="home pointer-events-none" {...slideAnimation("left")}>
            <motion.header {...slideAnimation("down")}>
              <img
                src="./1337-logo-black.svg"
                alt="1337 logo"
                className="h-8 w-auto object-contain"
              />
            </motion.header>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLanyard && (
          <motion.div
            key="lanyard"
            className="absolute inset-0 z-10 hidden xl:block pointer-events-none"
            {...lanyardAnimation}
          >
            <Lanyard
              frontImage="/1337-logo-black.svg"
              imageFit="contain"
              cardColor="#ffffff"
              orientation="portrait"
              finish="glossy"
              cornerRadius={0.3}
              size={0.45}
              anchor={lanyardFocused ? FOCUS_SLOT : SLOTS.right}
              strapLength={0.5}
              strapColor="#111111"
              strapWidth={0.65}
              metal="silver"
              gravity={1}
              damping={0.5}
              elasticity={0.5}
              breeze={0.5}
              interactive
              intro
              // a quick click selects the card; once selected, a click flips it
              onSelect={snap.selected === null ? () => (state.selected = "lanyard") : undefined}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {snap.intro && snap.selected !== null && (
          <motion.div
            key="back"
            className="absolute z-20 top-5 right-5"
            {...fadeAnimation}
          >
            <CustomButton
              type="filled"
              title="Back"
              handleClick={() => (state.selected = null)}
              customStyles="w-fit px-4 py-2.5 font-bold text-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Home;

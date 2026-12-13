import { color } from "framer-motion";
import { proxy } from "valtio";

const state = proxy({
  intro: true,
  selected: null, // home page item clicked: "shirt", "cup", "lanyard" or null
  color: "#000000",
  isLogoTexture: true,
  isFullTexture: false,
  logoDecal: './1337-logo-white.svg',
  fullDecal: './threejs.png'
});

export default state;

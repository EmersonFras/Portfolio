import { createSignal } from "nun-signals";

const screenWidth = createSignal(window.innerWidth);
const screenHeight = createSignal(window.innerHeight);

function updateScreenSize() {
  screenWidth.set(window.innerWidth);
  screenHeight.set(window.innerHeight);
}

window.addEventListener("resize", updateScreenSize);

export default function ScreenStore() {
  return {
    getWidth: () => screenWidth,
    getHeight: () => screenHeight
  };
}

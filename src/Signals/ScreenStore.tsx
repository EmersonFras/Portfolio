import { createSignal, computedSignal } from "nun-signals";

const screenWidth = createSignal(window.innerWidth);
const screenHeight = createSignal(window.innerHeight);

const isSmallScreen = computedSignal(() => screenWidth.get() < 900 || screenHeight.get() < 500);

function updateScreenSize() {
  screenWidth.set(window.innerWidth);
  screenHeight.set(window.innerHeight);
}


window.addEventListener("resize", updateScreenSize);

export default function ScreenStore() {
  return {
    getWidth: () => screenWidth,
    getHeight: () => screenHeight,
    isSmallScreen: () => isSmallScreen,
  };
}

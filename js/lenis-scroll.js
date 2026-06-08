import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

document.addEventListener("DOMContentLoaded", () => {
  let isMobile = window.innerWidth <= 900;

  const createScrollSettings = () => ({
    duration: isMobile ? 1.05 : 1.35,
    easing: (t) => 1 - Math.pow(1 - t, isMobile ? 3 : 3.5),
    direction: "vertical",
    gestureDirection: "vertical",
    smooth: true,
    smoothTouch: isMobile,
    touchMultiplier: isMobile ? 1.25 : 1.6,
    infinite: false,
    lerp: isMobile ? 0.075 : 0.075,
    wheelMultiplier: isMobile ? 1 : 0.9,
    orientation: "vertical",
    smoothWheel: true,
    syncTouch: isMobile,
  });

  let lenis = new Lenis(createScrollSettings());

  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  const handleResize = () => {
    const wasMobile = isMobile;
    isMobile = window.innerWidth <= 900;

    if (wasMobile !== isMobile) {
      lenis.destroy();
      lenis = new Lenis(createScrollSettings());
      lenis.on("scroll", ScrollTrigger.update);
    }
  };

  window.addEventListener("resize", handleResize);
});

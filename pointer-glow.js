(() => {
  const glow = document.querySelector(".cursor-glow");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!glow || !finePointer.matches || reducedMotion.matches) return;

  let latestPointerEvent;
  let animationFrame = 0;

  window.addEventListener("pointermove", (event) => {
    latestPointerEvent = event;
    if (animationFrame) return;

    animationFrame = window.requestAnimationFrame(() => {
      animationFrame = 0;
      const x = (latestPointerEvent.clientX / window.innerWidth) * 100;
      const y = (latestPointerEvent.clientY / window.innerHeight) * 100;
      glow.style.setProperty("--cursor-x", `${x}vw`);
      glow.style.setProperty("--cursor-y", `${y}vh`);
      glow.classList.add("is-visible");
    });
  }, { passive: true });

  const hideGlow = () => glow.classList.remove("is-visible");
  document.documentElement.addEventListener("pointerleave", hideGlow);
  window.addEventListener("blur", hideGlow);
})();

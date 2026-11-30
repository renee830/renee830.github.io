(() => {
  const card = document.querySelector('.case-hero__media[data-effect="tilt"]');
  if (!card) return;

  const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canTilt) return;

  const MAX_TILT = 10;
  const EASE = 0.12;

  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let glareX = 50;
  let glareY = 50;
  let glareO = 0;
  let targetGlareO = 0;
  let raf = null;

  const tick = () => {
    cx += (tx - cx) * EASE;
    cy += (ty - cy) * EASE;
    glareO += (targetGlareO - glareO) * EASE;

    card.style.setProperty("--rx", `${cx.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${cy.toFixed(2)}deg`);
    card.style.setProperty("--gx", `${glareX}%`);
    card.style.setProperty("--gy", `${glareY}%`);
    card.style.setProperty("--glare-o", glareO.toFixed(3));

    const settled = Math.abs(tx - cx) < 0.01 && Math.abs(ty - cy) < 0.01 &&
      Math.abs(targetGlareO - glareO) < 0.005;
    raf = settled ? null : requestAnimationFrame(tick);
  };
  const run = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    ty = (px - 0.5) * 2 * MAX_TILT;
    tx = -(py - 0.5) * 2 * MAX_TILT;
    glareX = px * 100;
    glareY = py * 100;
    targetGlareO = 1;
    run();
  });

  card.addEventListener("pointerleave", () => {
    tx = 0;
    ty = 0;
    targetGlareO = 0;
    run();
  });
})();

// Keep the paint area small even on high-DPI ultrawide screens.
export function track(svg: SVGSVGElement) {
  const line = svg.querySelector("polyline")!;
  const points: { x: number; y: number; t: number }[] = [];
  let frame = 0;
  let card: HTMLElement | null = null;
  let target: Element | null = null;
  let x = 0,
    y = 0,
    last = 0;
  function hide() {
    cancelAnimationFrame(frame);
    frame = 0;
    points.length = 0;
    svg.style.opacity = "0";
    card?.removeAttribute("data-lit");
    card = null;
    target = null;
  }
  function draw(now: number) {
    frame = 0;
    if (!target || !target.isConnected || document.hidden) {
      hide();
      return;
    }
    if (
      now - last >= 190 ||
      target.closest("input,textarea,dialog,p,h1,h2,h3,li:not(.orbit-node),.resume,[contenteditable]")
    ) {
      svg.style.opacity = "0";
      points.length = 0;
    } else {
      while (points.length && (now - points[0].t > 185 || Math.hypot(points[0].x - x, points[0].y - y) > 100))
        points.shift();
      const action = Boolean(target.closest("a:not(.project),summary,button"));
      svg.classList.toggle("action", action);
      line.setAttribute(
        "points",
        action ? "" : points.map((p) => 110 + p.x - x + "," + (110 + p.y - y)).join(" "),
      );
      svg.style.transform = "translate3d(" + (x - 110) + "px," + (y - 110) + "px,0)";
      svg.style.opacity = String(Math.min(1, (190 - (now - last)) / 125));
    }
    if (points.length || svg.style.opacity !== "0") frame = requestAnimationFrame(draw);
  }
  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return hide();
    target = event.target;
    x = event.clientX;
    y = event.clientY;
    last = performance.now();
    const next = target.closest<HTMLElement>(".project,.archive-item,.contribution");
    if (next !== card) card?.removeAttribute("data-lit");
    card = next;
    if (card) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", x - rect.left + "px");
      card.style.setProperty("--my", y - rect.top + "px");
      card.dataset.lit = "";
    }
    if (points.length >= 16) points.shift();
    points.push({ x, y, t: last });
    if (!frame) frame = requestAnimationFrame(draw);
  }
  const events = new AbortController();
  const options = { passive: true, signal: events.signal };
  document.addEventListener("pointermove", move, options);
  document.documentElement.addEventListener("pointerleave", hide, options);
  document.addEventListener("visibilitychange", hide, options);
  window.addEventListener("blur", hide, options);
  window.addEventListener("scroll", hide, options);
  return () => {
    events.abort();
    hide();
  };
}

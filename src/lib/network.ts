// A side view of the folds and brainstem, in a 720 × 600 drawing space.
const cortex =
  "M195 361 C166 369 134 365 124 349 C89 348 78 323 83 297 C65 273 77 237 93 222 Q95 185 133 164 Q142 130 178 126 C189 108 217 93 249 95 Q267 71 309 79 Q344 59 385 79 Q429 66 466 92 Q509 90 532 121 Q572 126 586 167 Q616 180 617 211 Q645 234 637 264 C661 289 647 321 633 328 Q630 363 598 372 Q572 389 542 375 Q517 375 501 367 C466 358 436 369 407 381 C367 397 346 388 320 411 C304 425 285 416 275 419 C252 434 222 413 225 395 Q201 392 195 361Z";
const hindbrain =
  "M403 390 C449 372 483 366 512 383 Q553 377 579 394 Q597 423 569 438 Q559 467 521 463 Q494 488 458 469 Q426 463 403 432Z";
const stem =
  "M341 409 Q345 390 394 390 C411 403 401 430 433 455 Q431 483 459 531 Q444 550 424 536 C399 497 390 467 367 453 Q337 447 341 409Z";
const folds = [
  "M113 343 Q82 278 149 258 T203 200 C193 166 232 157 254 169 S299 206 328 171",
  "M102 223 C124 185 167 193 165 223 Q165 238 128 247",
  "M128 167 Q144 149 174 162 Q189 170 201 153 C225 115 275 158 286 114",
  "M175 131 Q183 147 211 133 Q230 118 243 98",
  "M299 86 C252 170 344 131 345 188 Q349 211 332 235",
  "M326 76 C286 117 347 117 362 153 C376 192 351 202 368 230",
  "M383 80 Q406 105 379 133 Q369 152 398 161 T420 221",
  "M453 92 C435 127 387 116 409 144 Q421 161 445 157 C499 142 467 97 515 113",
  "M442 156 C453 166 476 176 483 199 Q488 221 464 242",
  "M547 132 C487 148 499 183 531 190 Q571 197 555 228",
  "M586 167 Q552 158 567 195 C595 223 596 249 544 267 Q511 282 527 327",
  "M626 233 C581 237 623 301 565 308 Q546 302 541 337",
  "M639 273 Q602 333 624 339 M574 316 Q625 348 581 375",
  "M142 363 C105 309 191 260 207 304 Q218 326 250 291",
  "M157 345 Q194 318 196 361 M194 361 C198 314 259 342 276 290",
  "M211 255 C266 253 217 195 262 203 C286 197 289 243 316 231",
  "M207 372 C239 298 318 293 368 274 C405 260 400 220 452 214",
  "M234 405 C233 356 296 322 331 323 S431 310 454 283 C486 246 519 267 526 219",
  "M264 418 Q249 385 303 370 T389 351 C421 348 454 357 481 317",
  "M313 410 C290 386 377 382 397 365 M492 364 C494 321 452 313 483 291",
  "M386 241 C352 256 310 263 275 268",
  "M406 406 Q484 360 584 412 M413 420 Q494 381 579 429 M425 432 Q506 402 567 439 M448 450 Q492 425 547 455",
  "M365 393 C360 445 402 443 435 535 M383 392 Q387 443 414 458",
];

type Point = { x: number; y: number; z: number; size: number; phase: number };
const color = (x: number, y: number) => {
  const mix = Math.max(0, Math.min(1, (x + y * 0.32 - 305) / 390));
  return "hsl(" + (274 - mix * 63) + " 100% " + (70 - mix * 6) + "%)";
};

function light(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, hue: string, alpha: number) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, hue);
  grad.addColorStop(1, "transparent");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = grad;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

function star(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, intensity: number) {
  const hue = color(x, y);
  light(ctx, x, y, size * 7, hue, intensity * 0.28);
  light(ctx, x, y, size * 3, hue, intensity * 0.95);
  ctx.beginPath();
  ctx.arc(x, y, size * 0.73, 0, Math.PI * 2);
  ctx.fillStyle = "#f7f3ff";
  ctx.globalAlpha = intensity;
  ctx.fill();
}

// Draw the dense, nonmoving texture once. Only a sparse signal layer needs frame updates.
function buildSurface(canvas: HTMLCanvasElement, compact: boolean) {
  const ctx = canvas.getContext("2d")!;
  const scale = canvas.width / 720;
  let seed = 9725;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const jitter = () => rand() + rand() + rand() - 1.5;
  const mask = new Path2D([cortex, hindbrain, stem].join(" "));
  const points: Point[] = [];
  for (let i = 0; i < 3300; i++) {
    const x = 66 + rand() * 590,
      y = 65 + rand() * 480;
    if (ctx.isPointInPath(mask, x, y)) {
      points.push({ x, y, z: jitter(), size: rand(), phase: rand() * 6.28 });
    }
  }
  ctx.scale(scale, scale);
  ctx.globalCompositeOperation = "lighter";
  light(ctx, 228, 227, 317, "#6932f4", 0.24);
  light(ctx, 502, 271, 292, "#1460fe", 0.19);
  for (let i = 0; i < 1000; i++) {
    const x = rand() * 720,
      y = rand() * 600;
    ctx.globalAlpha = rand() * 0.6;
    ctx.fillStyle = color(x, y);
    const r = rand() ** 4 * 1.6 + 0.4;
    ctx.fillRect(x, y, r, r);
    if (i % 51 === 0) star(ctx, x, y, rand() * 1.65 + 0.45, 0.73);
  }
  ctx.lineWidth = 0.58;
  const mesh = points.slice(0, compact ? 600 : 1000);
  for (let i = 0; i < mesh.length; i++) {
    const p = mesh[i];
    ctx.strokeStyle = color(p.x, p.y);
    ctx.beginPath();
    let count = 0;
    for (let j = i + 1; j < mesh.length && count < 6; j++) {
      const q = mesh[j];
      const d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
      if (d > 3200 || d < 70) continue;
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      count++;
    }
    ctx.globalAlpha = 0.2 + rand() * 0.32;
    ctx.stroke();
    if (p.size > 0.925) star(ctx, p.x, p.y, 1.45 + rand() * 3.4, 0.95);
  }
  for (const p of points) {
    ctx.fillStyle = color(p.x, p.y);
    ctx.globalAlpha = 0.45 + p.size * 0.55;
    ctx.fillRect(p.x, p.y, 0.6 + p.size * 1.6, 0.6 + p.size * 1.6);
  }
  for (const [index, d] of [cortex, hindbrain, stem, ...folds].entries()) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    const length = path.getTotalLength();
    const border = index < 3;
    const step = compact ? 3 : 2;
    for (let i = 0; i < length; i += step) {
      const { x, y } = path.getPointAtLength(i);
      const hue = color(x, y);
      ctx.fillStyle = hue;
      for (let j = 0; j < (border ? 10 : 7); j++) {
        const r = rand() * 1.45 + 0.35;
        const spread = j < 2 ? 3 : 16;
        ctx.globalAlpha = rand() * (border ? 0.95 : 0.68);
        ctx.fillRect(x + jitter() * spread, y + jitter() * spread, r, r);
      }
      if (rand() < (border ? 0.055 : 0.024)) star(ctx, x, y, rand() * 2.8 + 0.6, 0.96);
    }
  }
  return points.slice(0, compact ? 38 : 92);
}

export function animate(canvas: HTMLCanvasElement, compact: boolean) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const surface = document.createElement("canvas");
  const ratio = compact ? 1.2 : 1.5;
  const scale = Math.min(
    1.65,
    Math.max(0.8, (canvas.clientWidth * Math.min(window.devicePixelRatio, ratio)) / 720),
  );
  surface.width = canvas.width = Math.round(720 * scale);
  surface.height = canvas.height = Math.round(600 * scale);
  const nodes = buildSurface(surface, compact);
  const projected = nodes.map((n) => ({ ...n, hue: color(n.x, n.y), near: 0 }));
  const links = nodes.map((p, i) =>
    nodes
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 }))
      .filter((item) => item.d > 0)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .filter(({ j }) => j > i),
  );
  let x = -1000,
    y = -1000,
    dx = 0,
    dy = 0,
    last = 0,
    time = 0,
    frame = 0;
  let interval = 1000 / (compact ? 36 : 60),
    slow = 0;
  let visible = true,
    paused = false;
  function pointer(event: PointerEvent) {
    x = (event.offsetX * 720) / canvas.clientWidth;
    y = (event.offsetY * 600) / canvas.clientHeight;
  }
  function leave() {
    x = y = -1000;
  }
  function draw(now: number) {
    frame = 0;
    if (!visible || document.hidden || paused) return;
    frame = requestAnimationFrame(draw);
    if (now - last < interval - 1) return;
    if (last && now - last > interval * 1.8) slow++;
    else slow = Math.max(0, slow - 1);
    if (slow > 12) {
      interval = Math.min(interval * 1.5, 1000 / 24);
      slow = 0;
    }
    time += Math.min(50, now - last) * 0.001;
    // Preserve fractional frame time on high-refresh displays without catching up after a pause.
    last = now - Math.min(interval / 2, Math.max(0, now - last - interval));
    dx += ((x < 0 ? 0 : (x - 360) * 0.04) - dx) * 0.085;
    dy += ((y < 0 ? 0 : (y - 300) * 0.045) - dy) * 0.085;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(surface, dx * 0.35, dy * 0.35);
    ctx.save();
    ctx.scale(canvas.width / 720, canvas.height / 600);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = 0.85;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i],
        p = projected[i];
      const near = x < 0 ? 0 : Math.max(0, 1 - Math.hypot(x - n.x, y - n.y) / 112);
      p.near += (near - p.near) * 0.18;
      p.x += (n.x + n.z * dx + Math.sin(time * 0.5 + n.phase) * 4 + (x - n.x) * near * 0.32 - p.x) * 0.35;
      p.y += (n.y + n.z * dy + Math.cos(time * 0.6 + n.phase) * 4 + (y - n.y) * near * 0.32 - p.y) * 0.35;
      p.size = (1.35 + 1.6 * n.size) * (1 + 0.35 * Math.sin(time * 1.6 + n.phase)) + p.near * 2.8;
    }
    for (let i = 0; i < nodes.length; i++) {
      const p = projected[i];
      const near = p.near;
      ctx.strokeStyle = p.hue;
      for (const { j } of links[i]) {
        const q = projected[j];
        ctx.globalAlpha = 0.48 + 0.52 * near;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
        if (i % 6 === 0 || near > 0.3) {
          const t = (time * 0.38 + p.phase) % 1;
          star(ctx, p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, 1.8, Math.sin(t * Math.PI));
        }
      }
      star(ctx, p.x, p.y, p.size, 0.85);
    }
    ctx.restore();
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !paused) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  canvas.addEventListener("pointermove", pointer);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("pointercancel", leave);
  document.addEventListener("visibilitychange", sync);
  draw(performance.now());
  return {
    pause(value: boolean) {
      paused = value;
      sync();
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointermove", pointer);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      surface.width = surface.height = 0;
    },
  };
}

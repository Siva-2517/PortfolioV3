import { profile } from "@/content/profile";
import styles from "./NeuralArrival.module.css";

// Each half grows from the bridge to the outer folds, then the finer mesh lights up.
function hemisphere(right: boolean) {
  return `<g transform="${right ? "translate(640 0) scale(-1 1)" : ""}" color="${right ? "#59baff" : "#ad80ff"}">
    <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path pathLength="1" d="M320 198 282 173 246 201 216 163 174 184 M320 198 274 242 236 254 205 230 M282 173 267 114 226 118"/>
      <path pathLength="1" d="M267 114 286 63 245 39 210 56 174 62 143 98 118 113 109 149 81 185 88 218 76 246 94 279 136 300 157 328 198 336 221 362 266 368 296 341 305 296 274 242 M246 201 205 230 155 229 110 203 81 185 M226 118 185 129 143 98 M236 254 220 295 157 328 M286 63 306 97 297 136 320 198"/>
      <path pathLength="1" d="M210 56 226 118 174 184 109 149 185 129 216 163 267 114 297 136 282 173 274 242 246 201 236 254 155 229 136 300 198 336 220 295 266 368 271 316 305 296 236 254 M88 218 110 203 174 184 155 229 94 279 171 272 220 295 205 230 174 184 M245 39 226 118 286 63 M174 62 185 129 M110 203 109 149 M271 316 220 295 M155 229 76 246"/>
      <path pathLength="1" d="M143 98 210 56 185 129 118 113 M267 114 246 201 226 118 M216 163 205 230 171 272 136 300 M88 218 155 229 171 272 157 328 M296 341 271 316 274 242 297 136 M221 362 220 295"/>
    </g>
    ${[
      [
        [282, 173],
        [246, 201],
        [274, 242],
        [267, 114],
      ],
      [
        [216, 163],
        [226, 118],
        [205, 230],
        [236, 254],
        [174, 184],
        [286, 63],
        [305, 296],
        [155, 229],
        [185, 129],
        [220, 295],
      ],
      [
        [245, 39],
        [210, 56],
        [174, 62],
        [143, 98],
        [109, 149],
        [81, 185],
        [110, 203],
        [88, 218],
        [94, 279],
        [136, 300],
        [157, 328],
        [198, 336],
        [266, 368],
        [296, 341],
        [271, 316],
        [171, 272],
        [297, 136],
      ],
    ]
      .map(
        (points, i) =>
          `<g fill="currentColor" data-wave="${i}">${points.map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="${j % 3 === 0 ? 4 : 2}"/>`).join("")}</g>`,
      )
      .join("")}
    <path fill="none" stroke="white" pathLength="1" d="M320 198 282 173 267 114 226 118 185 129 174 184 110 203 88 218"/>
  </g>`;
}

const artwork = `<div data-scene aria-hidden="true">
  <svg viewBox="0 0 640 410" fill="none">
    ${hemisphere(false)}${hemisphere(true)}
    <circle cx="320" cy="198" r="6" fill="white"/>
  </svg>
  <div data-identity><strong></strong><span></span></div>
</div>`;

// A parser-run script makes dismissal work before hydration. Only the script belongs
// to React. The native dialog owns focus and makes the underlying page inert.
const start = `(()=>{
  const script = document.currentScript;
  const key = "portfolio:arrival";
  let dialog, timer;
  if (!window.AbortController) return;
  const events = new AbortController();
  function finish(){
    clearTimeout(timer);
    events.abort();
    if (dialog) {
      const wasOpen = dialog.open;
      if (wasOpen) dialog.close();
      dialog.remove();
      // Reset sequential navigation to the page start, away from the dialog's
      // former DOM position. Leave any restored focus and existing tabindex intact.
      const body = document.body;
      if (wasOpen && document.activeElement === body && !body.hasAttribute("tabindex")) {
        body.tabIndex = -1;
        body.focus({preventScroll:true});
        body.removeAttribute("tabindex");
      }
    }
  }
  function skipToPage(){
    finish();
    document.querySelector(".skip")?.focus({preventScroll:true});
  }
  try {
    if (!script || location.pathname !== "/" || sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "seen");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || location.hash || document.hidden || navigator.connection?.saveData ||
        !window.HTMLDialogElement?.prototype.showModal || !CSS.supports("animation-name","arrival")) return;

    dialog = document.createElement("dialog");
    dialog.className = script.dataset.overlay;
    dialog.setAttribute("aria-label", "Portfolio introduction");
    dialog.innerHTML = ${JSON.stringify(artwork)};
    dialog.querySelector("strong").textContent = script.dataset.name;
    dialog.querySelector("span").textContent = script.dataset.role;

    const options = {signal: events.signal};
    dialog.setAttribute("aria-description", "Press Escape or Enter to continue to the portfolio.");
    dialog.addEventListener("click",finish,options);
    dialog.addEventListener("close",finish,options);
    dialog.addEventListener("animationend",e=>{if(e.target===dialog) finish()},options);
    motion.addEventListener("change",finish,options);
    document.addEventListener("visibilitychange",finish,options);
    window.addEventListener("pagehide",finish,options);
    window.addEventListener("hashchange",finish,options);
    window.addEventListener("wheel",finish,{...options,passive:true});
    window.addEventListener("keydown",e=>{
      if (["Tab","Escape","Enter"," "].includes(e.key)) {
        e.preventDefault();
        skipToPage();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==="k") {
        finish();
        document.querySelector(".quick")?.focus({preventScroll:true});
      }
    },{...options,capture:true});
    timer = setTimeout(finish,4600);
    document.body.append(dialog);
    dialog.showModal();
    if (getComputedStyle(dialog).animationName === "none") finish();
  } catch { finish() }
})();`;

export function NeuralArrival() {
  return (
    <script
      data-overlay={styles.overlay}
      data-name={profile.name}
      data-role={profile.role}
      dangerouslySetInnerHTML={{ __html: start }}
    />
  );
}

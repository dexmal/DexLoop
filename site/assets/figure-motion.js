/* Keynote-grade layered playback built directly from the original PPTX figures. */
(() => {
  "use strict";

  const states = new WeakMap();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let manifestPromise = null;
  let manifestData = null;

  function loadManifest() {
    if (manifestData) return Promise.resolve(manifestData);
    if (!manifestPromise) {
      manifestPromise = fetch("./assets/media/report/layers/manifest.json")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          manifestData = data;
          return data;
        })
        .catch(() => null);
    }
    return manifestPromise;
  }

  function clamp01(v) {
    return v <= 0 ? 0 : v >= 1 ? 1 : v;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function applyLayer(item, p, cycleFade) {
    const { el, anim, start, end } = item;
    if (anim === "static") {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.clipPath = "none";
      return;
    }

    const raw = clamp01((p - start) / Math.max(0.001, end - start));
    if (raw <= 0) {
      el.style.opacity = "0";
      return;
    }

    const e = easeOutCubic(raw);
    const eSoft = easeOutQuart(raw);
    const alpha = Math.min(1, raw * 4.5) * cycleFade;

    switch (anim) {
      case "fade":
        el.style.opacity = String(e * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = "none";
        break;
      case "rise":
        el.style.opacity = String(alpha);
        el.style.transform = `translate3d(0, ${(1 - eSoft) * 14}px, 0)`;
        el.style.clipPath = "none";
        break;
      case "fade-up":
        el.style.opacity = String(alpha);
        el.style.transform = `translate3d(0, ${(1 - e) * 7}px, 0)`;
        el.style.clipPath = "none";
        break;
      case "slide-right":
        el.style.opacity = String(alpha);
        el.style.transform = `translate3d(${-(1 - eSoft) * 18}px, 0, 0)`;
        el.style.clipPath = "none";
        break;
      case "pop":
        el.style.opacity = String(alpha);
        el.style.transform = `scale(${0.9 + 0.1 * eSoft})`;
        el.style.clipPath = "none";
        break;
      case "grow-up":
        el.style.opacity = String(Math.min(1, raw * 6) * cycleFade);
        el.style.transform = `scaleY(${Math.max(0.001, eSoft)})`;
        el.style.clipPath = "none";
        break;
      case "wipe-right":
        el.style.opacity = String(Math.min(1, raw * 7) * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = `inset(0 ${(1 - e) * 100}% 0 0)`;
        break;
      case "wipe-left":
        el.style.opacity = String(Math.min(1, raw * 7) * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = `inset(0 0 0 ${(1 - e) * 100}%)`;
        break;
      case "wipe-down":
        el.style.opacity = String(Math.min(1, raw * 7) * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = `inset(0 0 ${(1 - e) * 100}% 0)`;
        break;
      case "wipe-up":
        el.style.opacity = String(Math.min(1, raw * 7) * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = `inset(${(1 - e) * 100}% 0 0 0)`;
        break;
      default:
        el.style.opacity = String(e * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = "none";
        break;
    }
  }

  function paintState(state, progress) {
    if (!state.ready) return;
    const p = reduced.matches ? 0.92 : clamp01(Number(progress) || 0);
    // Build smoothly 0..0.90, hold complete figure 0.90..0.955, gently dissolve 0.955..1.00
    const cycleFade =
      p < 0.955 ? 1 : 1 - easeInOutQuad(clamp01((p - 0.955) / 0.045));
    for (let i = 0; i < state.items.length; i++) {
      applyLayer(state.items[i], p, cycleFade);
    }
  }

  function mount(stage, number, spec) {
    const host = document.createElement("div");
    host.className = "fig-layers-host";
    host.setAttribute("aria-hidden", "true");

    const state = {
      number,
      host,
      items: [],
      ready: false,
      lastProgress: 0,
      aborted: false,
    };

    const readyPromises = [];
    for (const layer of spec.layers) {
      const img = document.createElement("img");
      img.className = `fig-layer fig-anim-${layer.anim}`;
      img.alt = "";
      img.draggable = false;
      img.style.left = `${layer.x}%`;
      img.style.top = `${layer.y}%`;
      img.style.width = `${layer.w}%`;
      img.style.height = `${layer.h}%`;
      if (layer.anim === "grow-up") {
        img.style.transformOrigin = "center bottom";
      } else if (layer.anim === "pop") {
        img.style.transformOrigin = "center center";
      }
      const p = new Promise((resolve) => {
        const done = () => {
          if (typeof img.decode === "function") {
            img
              .decode()
              .catch(() => {})
              .finally(resolve);
          } else {
            resolve();
          }
        };
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", resolve, { once: true });
        img.src = layer.src;
        if (img.complete) done();
      });
      readyPromises.push(p);
      host.appendChild(img);
      state.items.push({
        el: img,
        anim: layer.anim,
        start: layer.start,
        end: layer.end,
      });
    }

    stage.appendChild(host);
    states.set(stage, state);
    Promise.all(readyPromises).then(() => {
      if (state.aborted) return;
      state.ready = true;
      stage.classList.add("is-layered");
      paintState(state, state.lastProgress);
    });
    return state;
  }

  function render(stage, number, progress) {
    if (!stage) return;
    const existing = states.get(stage);
    if (existing && existing.number === number) {
      existing.lastProgress = progress;
      paintState(existing, progress);
      return;
    }
    if (existing) clear(stage);

    const placeholder = {
      number,
      host: null,
      items: [],
      ready: false,
      lastProgress: progress,
      aborted: false,
    };
    states.set(stage, placeholder);

    loadManifest().then((data) => {
      if (placeholder.aborted || states.get(stage) !== placeholder) return;
      const spec = data && data[String(number)];
      if (!spec || !spec.layers?.length) return;
      const mounted = mount(stage, number, spec);
      mounted.lastProgress = placeholder.lastProgress;
      if (mounted.ready) paintState(mounted, mounted.lastProgress);
    });
  }

  function clear(stage) {
    const state = states.get(stage);
    if (state) {
      state.aborted = true;
      if (state.host) state.host.remove();
      states.delete(stage);
    }
    stage?.classList.remove("is-layered");
  }

  window.DArkFigureMotion = { render, clear };
})();

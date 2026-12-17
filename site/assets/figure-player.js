"use strict";
(() => {
  const slideRoots = [...document.querySelectorAll("[data-figure-slide]")];
  if (!slideRoots.length) return;
  const dialog = document.querySelector("[data-figure-dialog]");
  const fullImage = dialog?.querySelector("[data-figure-full-image]");
  const dialogScroll = dialog?.querySelector("[data-figure-scroll]");
  const dialogTitle = dialog?.querySelector("[data-figure-dialog-title]");
  const zoomValue = dialog?.querySelector("[data-figure-zoom-value]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = 11500;
  const figures = {
    1: {
      width: 5200,
      height: 3224,
      en: "Research overview",
      zh: "研究概览",
      alt: "DexLoop research overview, Figure 1 from the paper",
    },
    2: {
      width: 4880,
      height: 2739,
      en: "System architecture",
      zh: "系统架构",
      alt: "DexLoop robot and cloud system architecture, Figure 2 from the paper",
    },
    3: {
      width: 4401,
      height: 2283,
      en: "Control and learning loop",
      zh: "控制与学习闭环",
      alt: "DexLoop control and learning loop, Figure 3 from the paper",
    },
  };
  let zoom = 1;
  let dialogController = null;
  const isZh = () => document.documentElement.lang.startsWith("zh");

  const applyZoom = () => {
    if (!dialog || !dialogController || !fullImage || !dialogScroll) return;
    const figure = dialogController.figure;
    const fit = Math.min(
      (dialogScroll.clientWidth - 32) / figure.width,
      (dialogScroll.clientHeight - 32) / figure.height,
      1,
    );
    fullImage.style.width = `${Math.round(figure.width * fit * zoom)}px`;
    fullImage.style.height = "auto";
    if (zoomValue) zoomValue.textContent = `${Math.round(zoom * 100)}%`;
  };

  const localizeNode = (container) => {
    const lang = isZh() ? "zh" : "en";
    container.querySelectorAll("[data-fig-en]").forEach((el) => {
      el.textContent = el.dataset[`fig${lang === "zh" ? "Zh" : "En"}`];
    });
    container.querySelectorAll("[data-fig-en-aria]").forEach((el) => {
      el.setAttribute(
        "aria-label",
        el.dataset[`fig${lang === "zh" ? "Zh" : "En"}Aria`],
      );
    });
  };

  const controllers = slideRoots.map((root) => {
    const number = Number(root.dataset.figureSlide);
    const figure = figures[number];
    const stage = root.querySelector("[data-figure-stage]");
    const viewport = root.querySelector("[data-figure-viewport]");
    const image = root.querySelector("[data-figure-image]");
    const status = root.querySelector("[data-figure-status]");
    const statusText = root.querySelector("[data-figure-status-text]");
    const retryButton = root.querySelector("[data-figure-retry]");
    const playButton = root.querySelector("[data-figure-play]");
    const playIcon = root.querySelector("[data-figure-play-icon]");
    const playLabel = root.querySelector("[data-figure-play-label]");
    const expandButton = root.querySelector("[data-figure-expand]");
    const seek = root.querySelector("[data-figure-seek]");

    let progress = reduced.matches ? 0.92 : 0;
    let lastTime = 0;
    let userPaused = reduced.matches;
    let imageState = "loading";
    let imageRequest = 0;
    let loadTimer = 0;
    let imageListeners;
    let retryCount = 0;
    let loadedUrl = "";

    stage.style.aspectRatio = `${figure.width} / ${figure.height}`;
    root.dataset.figure = String(number);

    const active = () => {
      const deck = root.closest("[data-deck]");
      const rect = deck?.getBoundingClientRect();
      return (
        root.closest("[data-deck-slide]")?.classList.contains("is-current") &&
        rect &&
        rect.bottom > 100 &&
        rect.top < innerHeight - 100 &&
        !document.hidden &&
        !dialog?.open &&
        !userPaused
      );
    };

    const isCurrentSlide = () =>
      Boolean(
        root.closest("[data-deck-slide]")?.classList.contains("is-current"),
      );

    const updateStatus = () => {
      root.dataset.imageState = imageState;
      status.hidden = imageState === "ready" || imageState === "loading";
      if (imageState === "error") {
        statusText.textContent = isZh()
          ? "图片加载失败"
          : "Figure could not load";
        retryButton.hidden = false;
      } else if (imageState === "loading-visible") {
        status.hidden = false;
        statusText.textContent = isZh() ? "正在加载图片…" : "Loading figure…";
        retryButton.hidden = true;
      }
    };

    const syncPlay = () => {
      const playing = active() && imageState === "ready";
      root.dataset.playing = String(playing);
      playButton.disabled = imageState !== "ready";
      expandButton.disabled = imageState !== "ready";
      playIcon.textContent = playing ? "Ⅱ" : "▶";
      playLabel.textContent = isZh()
        ? playing
          ? "暂停"
          : "播放"
        : playing
          ? "Pause"
          : "Play";
      playButton.setAttribute(
        "aria-label",
        playButton.dataset[
          `fig${isZh() ? "Zh" : "En"}Aria${playing ? "Pause" : "Play"}`
        ],
      );
    };

    const paint = () => {
      seek.value = String(Math.round(progress * 1000));
      seek.style.setProperty("--figure-progress", `${progress * 100}%`);
      if (imageState === "ready" && window.DArkFigureMotion) {
        window.DArkFigureMotion.render(stage, number, progress);
      }
    };

    const fitStage = () => {
      if (!viewport.clientWidth || !viewport.clientHeight) return;
      const ratio = figure.width / figure.height;
      const width = Math.min(
        viewport.clientWidth,
        viewport.clientHeight * ratio,
      );
      stage.style.width = `${width}px`;
      stage.style.height = `${width / ratio}px`;
    };

    const loadImage = (retry = false) => {
      clearTimeout(loadTimer);
      imageListeners?.abort();
      imageListeners = new AbortController();
      const request = ++imageRequest;
      imageState = "loading";
      loadedUrl = "";
      updateStatus();
      syncPlay();
      const src = `./assets/media/report/figure-${number}.webp${retry ? `?retry=${++retryCount}` : ""}`;
      const requestedUrl = new URL(src, document.baseURI).href;
      const finish = (state) => {
        if (request !== imageRequest || image.src !== requestedUrl) return;
        clearTimeout(loadTimer);
        imageState = state;
        lastTime = 0;
        if (state === "ready") loadedUrl = requestedUrl;
        updateStatus();
        syncPlay();
        if (state === "ready") {
          fitStage();
          paint();
        }
      };
      image.addEventListener("load", () => finish("ready"), {
        signal: imageListeners.signal,
      });
      image.addEventListener("error", () => finish("error"), {
        signal: imageListeners.signal,
      });
      image.src = src;
      if (image.complete) finish(image.naturalWidth ? "ready" : "error");
      if (imageState === "loading")
        loadTimer = setTimeout(() => {
          if (request === imageRequest && imageState === "loading") {
            imageState = "loading-visible";
            updateStatus();
          }
        }, 350);
    };

    retryButton.addEventListener("click", () => loadImage(true));
    playButton.addEventListener("click", () => {
      userPaused = !userPaused;
      lastTime = 0;
      syncPlay();
    });
    seek.addEventListener("input", () => {
      progress = Number(seek.value) / 1000;
      lastTime = 0;
      paint();
    });
    expandButton.addEventListener("click", () => {
      if (imageState !== "ready" || !dialog || !fullImage) return;
      dialogController = ctrl;
      zoom = 1;
      fullImage.width = figure.width;
      fullImage.height = figure.height;
      fullImage.alt = figure.alt;
      fullImage.src = loadedUrl;
      if (dialogTitle) dialogTitle.textContent = figure[isZh() ? "zh" : "en"];
      window.DArkFigureMotion?.clear(stage);
      dialog.showModal();
      applyZoom();
      syncPlay();
    });

    new ResizeObserver(fitStage).observe(viewport);

    const ctrl = {
      root,
      figure,
      stage,
      fitStage,
      paint,
      syncPlay,
      localize: () => {
        localizeNode(root);
        updateStatus();
        syncPlay();
      },
      onReducedChange: () => {
        if (reduced.matches) userPaused = true;
        lastTime = 0;
        syncPlay();
      },
      onVisibilityChange: () => {
        lastTime = 0;
        syncPlay();
      },
      onSlideActivated: () => {
        fitStage();
        if (!userPaused && !reduced.matches) progress = 0;
        if (imageState === "error") loadImage(true);
        else if (imageState === "ready") paint();
        lastTime = 0;
        syncPlay();
      },
      tick: (time) => {
        if (active() && imageState === "ready") {
          if (lastTime) progress += Math.min(time - lastTime, 100) / duration;
          if (progress >= 1) progress = progress % 1;
          paint();
          lastTime = time;
        } else {
          lastTime = 0;
        }
        const shouldPlay = Boolean(active() && imageState === "ready");
        if (root.dataset.playing !== String(shouldPlay)) syncPlay();
      },
      isCurrentSlide,
    };

    fitStage();
    loadImage();
    ctrl.localize();
    return ctrl;
  });

  if (dialog) {
    localizeNode(dialog);
    dialog
      .querySelector("[data-figure-close]")
      ?.addEventListener("click", () => dialog.close());
    dialog
      .querySelector("[data-figure-zoom-in]")
      ?.addEventListener("click", () => {
        zoom = Math.min(zoom * 1.5, 8);
        applyZoom();
      });
    dialog
      .querySelector("[data-figure-zoom-out]")
      ?.addEventListener("click", () => {
        zoom = Math.max(zoom / 1.5, 1);
        applyZoom();
      });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      dialogController?.paint();
      dialogController?.syncPlay();
      dialogController = null;
    });
  }

  window.addEventListener("resize", () => {
    controllers.forEach((ctrl) => ctrl.fitStage());
    if (dialog?.open) applyZoom();
  });

  new MutationObserver(() => {
    controllers.forEach((ctrl) => ctrl.localize());
    if (dialog) {
      localizeNode(dialog);
      if (dialogController && dialogTitle) {
        dialogTitle.textContent = dialogController.figure[isZh() ? "zh" : "en"];
      }
    }
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });

  reduced.addEventListener?.("change", () =>
    controllers.forEach((ctrl) => ctrl.onReducedChange()),
  );
  document.addEventListener("visibilitychange", () =>
    controllers.forEach((ctrl) => ctrl.onVisibilityChange()),
  );
  window.addEventListener("ark:deck-change", () => {
    controllers.forEach((ctrl) => {
      if (ctrl.isCurrentSlide()) ctrl.onSlideActivated();
      else ctrl.syncPlay();
    });
  });

  const frame = (time) => {
    controllers.forEach((ctrl) => ctrl.tick(time));
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();

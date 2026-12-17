"use strict";
const en = {
  skip: "Skip to content",
  "brand.aria": "DexLoop home",
  "menu.aria": "Toggle navigation",
  "nav.results": "Single-Task",
  "nav.generalization": "Transfer",
  "nav.continual": "Continual",
  "nav.scaling": "Scaling",
  "nav.system": "System",
  "nav.explore": "Explore",
  "roadmap.aria": "Evaluation chapters",
  "rail.title": "Chapters",
  "chapter.single": "Single-Robot Single-Task",
  "chapter.transfer": "Cross-Robot Transfer",
  "chapter.continual": "Continual Learning",
  "chapter.scaling": "Multi-Robot Single-Task",
  "chapter.system": "System Benchmarks",
  "chapter.workflow": "Workflow Ablation",
  "nav.workflow": "Ablation",
  "deck.overview": "Home",
  "deck.research": "Research",
  "deck.architecture": "Architecture",
  "deck.learning": "Loop",
  "deck.label": "Featured pages",
  "deck.prev": "Previous page",
  "deck.next": "Next page",
  "deck.down": "Results",
  "hero.report": "Technical Report (PDF)",
  "hero.time": "Multi-robot scaling",
  "hero.timeNote": "1 → 16 robots · book retrieval",
  "hero.success": "Real-world success",
  "hero.successNote": "16 real-world tasks · 20 trials each",
  "hero.pause": "Pause motion",
  "hero.resume": "Play motion",
  "results.title": "93.1% Mean Success Across 16 Real-World Tasks",
  "results.desc":
    "Across 16 real-world tasks, mean success is 93.1%. Each task uses a separately post-trained policy on one Dexmal Mirror robot and 20 autonomous evaluation trials: 95.0% on 10 Table30 V2 benchmarks and 90.0% on 6 additional long-horizon tasks.",
  "results.intro": "Dexmal Mirror (One Policy per Task)",
  "results.videoAria": "Task demo video",
  "results.success": "successes",
  "results.hours": "training time",
  "results.colScore": "score",
  "results.chartTitle": "Autonomous Success",
  "results.chartUnit": "20 trials per task",
  "results.filterLabel": "Task group",
  "results.all": "All 16 · 93.1%",
  "results.table30": "Table30 V2 · 10 tasks · 95.0%",
  "results.additional": "Other 6 tasks · 90.0%",
  "results.sort": "Sort by failures",
  "results.still": "Scene image",
  "results.mediaError": "Video unavailable · click task to retry",
  "media.retry": "Video unavailable. Retry",
  "wf.title": "Workflow Comparison Under a 4-Hour Budget",
  "wf.desc":
    "Overlapping online human-in-the-loop collection with cloud updates gives Full DexLoop higher success than Offline SFT and Iterative SFT + HG-DAgger in 4 hours, versus 15.5–33.0 hours of total turnaround for the comparison workflows.",
  "wf.viewLabel": "View comparison",
  "wf.chart": "Charts",
  "wf.table": "Data table",
  "wf.legendLabel": "Workflow colors",
  "wf.offlineShort": "Offline SFT",
  "wf.iter": "Iterative SFT + HG-DAgger",
  "wf.timeChart": "Total time ↓",
  "wf.successChart": "Success rate ↑",
  "wf.tableCaption": "Workflow comparison across tasks",
  "wf.task": "Task",
  "wf.workflow": "Workflow",
  "wf.collection": "Collection · h",
  "wf.turnaround": "Total time · h",
  "wf.trials": "Autonomous success",
  "gen.title": "Cross-Robot Transfer",
  "gen.desc":
    "A shared four-task DM0.5 policy trained across four Dexmal Mirror robots reaches 81.25% mean zero-shot success on a held-out robot of the same model. In a separate bagging experiment, a held-out same-model robot succeeds in 8/10 trials.",
  "cont.title": "Continual Learning",
  "cont.desc":
    "Task-balanced mixed replay expands a shared policy from four to eight real-world tasks, with 85.0% mean completion on the original four and 77.5% on the four newly added tasks.",
  "gen.sameTitle": "Same-Model Robots",
  "gen.dm05Label": "DM0.5 (4 Tasks)",
  "gen.bagTitle": "Bagging Only",
  "gen.expandTitle": "4 to 8 Tasks",
  "gen.origLabel": "Original 4 Tasks",
  "gen.addedLabel": "4 Added Tasks",
  "gen.origSub": "Original 4 Tasks (Before vs. After)",
  "gen.addedSub": "Added 4 Tasks",
  "gen.casesLabel": "Unseen-Object Qualitative Cases",
  "gen.train": "Training",
  "gen.held": "Held-out",
  "gen.towel": "Fold Towel",
  "gen.towelAria": "Fold Towel video",
  "gen.mean": "Mean",
  "gen.figAlt": "Scenes for four original and four added tasks",
  "gen.before": "Before",
  "gen.after": "After",
  "gen.spoon": "Spoon in Drawer",
  "gen.eggs": "Pack Eggs and Close Carton",
  "gen.eggsAria": "Pack Eggs and Close Carton video",
  "gen.brushAria": "Brush grasp recovery video",
  "gen.brush": "Brush grasp recovery",
  "gen.hatAria": "Hat repositioning video",
  "gen.hat": "Hat requires repositioning",
  "gen.bottleAria": "Bottle grasp failure video",
  "gen.bottle": "Bottle grasp failure",
  "scale.title": "Performance Scaling with Robots",
  "scale.desc":
    "On Retrieve and Open a Book, increasing concurrent physical robots from 1 to 16 accelerates learning and lifts autonomous success from 5/10 to 9/10 (mean score 75 to 92) while cloud training continues.",
  "scale.robot": "Retrieve and Open a Book",
  "scale.robot1": "1 robot",
  "scale.robot2": "4 robots",
  "scale.robot3": "8 robots",
  "scale.robot4": "16 robots",
  "scale.figAlt": "Learning trends for one to sixteen physical robots",
  "sys.title": "Cloud and System Benchmarks",
  "sys.desc":
    "On 16× H200 GPUs, separate rollout and learner pools expose the throughput–latency tradeoff. Per-robot gateway isolation keeps training running during gateway restarts; SDK dispatch latency is 13.06–13.69 ms.",
  "scale.faultTitle": "System Resilience and Speed",
  "scale.fault": "Training steps under 4-Gateway restarts",
  "scale.dispatch": "SDK dispatch latency",
  "scale.suffix": "RTX 4090 action-expert speedup",
  "ev.la": "DexLoop learning loop",
  "ev.tt": "GPU Partition Tradeoff (16× H200)",
  "ev.ta": "GPU resource allocation comparison",
  "ev.tthrough": "Training Throughput (samples/s)",
  "ev.tlat": "Client E2E Median (ms)",
  "ev.samples": "samples / s",
  "ev.ms": "ms median client E2E",
  "ev.point": "Throughput +36%, Latency 7.9×",
  "explore.title": "Interactive 3D Workbench",
  "explore.desc":
    "Pick a task cube on the Dexmal Mirror table to watch the dual-arm robot place it and play its real-world rollout.",
  "explore.launch": "Open 3D Workbench",
  "explore.videos": "Interactive 3D Workbench",
  "explore.scene": "3D Workbench",
  "explore.close": "Close",
  "footer.top": "Back to top ↑",
};
const zh = {
  skip: "跳到正文",
  "brand.aria": "DexLoop 首页",
  "menu.aria": "展开导航",
  "nav.results": "单机单任务",
  "nav.generalization": "跨机迁移",
  "nav.continual": "多任务增量",
  "nav.scaling": "多机扩展",
  "nav.system": "系统基准",
  "nav.explore": "探索",
  "roadmap.aria": "实验章节导航",
  "rail.title": "章节导航",
  "chapter.single": "单机单任务",
  "chapter.transfer": "跨机零样本迁移",
  "chapter.continual": "多任务增量扩展",
  "chapter.scaling": "多机单任务",
  "chapter.system": "云边系统基准",
  "chapter.workflow": "工作流消融",
  "nav.workflow": "消融",
  "deck.overview": "首页",
  "deck.research": "研究",
  "deck.architecture": "架构",
  "deck.learning": "闭环",
  "deck.label": "精选页面",
  "deck.prev": "上一页",
  "deck.next": "下一页",
  "deck.down": "结果",
  "hero.report": "阅读技术报告 · PDF",
  "hero.time": "多机规模扩展",
  "hero.timeNote": "1 → 16 台机器人 · 取书任务",
  "hero.success": "真机任务成功率",
  "hero.successNote": "16 项真机任务 · 每项 20 次评测",
  "hero.pause": "暂停背景动画",
  "hero.resume": "播放背景动画",
  "results.title": "16 项真机任务，平均成功率 93.1%",
  "results.desc":
    "16 项真机任务平均成功率为 93.1%。每项任务在单台 Dexmal Mirror 上单独后训练，并进行 20 次自主评测：10 项 Table30 V2 基准达 95.0%，6 项长程任务达 90.0%。",
  "results.intro": "Dexmal Mirror · 单任务策略",
  "results.videoAria": "任务演示视频",
  "results.success": "成功",
  "results.hours": "训练时长",
  "results.colScore": "评分",
  "results.chartTitle": "自主成功率",
  "results.chartUnit": "每项任务 20 次",
  "results.filterLabel": "任务组",
  "results.all": "全部 16 项 · 93.1%",
  "results.table30": "Table30 V2 · 10 项 · 95.0%",
  "results.additional": "其他 6 项 · 90.0%",
  "results.sort": "按失败次数排序",
  "results.still": "场景图片",
  "results.mediaError": "视频暂时无法播放 · 点击任务重试",
  "media.retry": "视频无法播放，重试",
  "wf.title": "流程对照 · DexLoop 4 小时预算",
  "wf.desc":
    "在线人机协同采集与云端更新重叠执行，使 Full DexLoop 在 4 小时内达到高于离线 SFT 与迭代 HG-DAgger 的成功率；对照流程总周转为 15.5–33.0 小时。",
  "wf.viewLabel": "切换对照视图",
  "wf.chart": "图表",
  "wf.table": "数据表",
  "wf.legendLabel": "流程颜色图例",
  "wf.offlineShort": "离线 SFT",
  "wf.iter": "迭代 SFT + HG-DAgger",
  "wf.timeChart": "总耗时 ↓",
  "wf.successChart": "自主成功率 ↑",
  "wf.tableCaption": "三项任务流程对照数据",
  "wf.task": "任务",
  "wf.workflow": "流程",
  "wf.collection": "采集 · 小时",
  "wf.turnaround": "总时间 · 小时",
  "wf.trials": "自主成功率",
  "gen.title": "跨机零样本迁移",
  "gen.desc":
    "四台 Dexmal Mirror 联合训练的四任务共享 DM0.5 策略，在未见过的同型号真机上零样本迁移达到 81.25% 平均成功率。另一个独立的装袋实验中，未参与训练的同型号机器人成功完成 8/10 次评测。",
  "cont.title": "多任务增量持续学习",
  "cont.desc":
    "任务配额混合回放将共享策略从四项扩展至八项真机任务，原四项平均完成率为 85.0%，新增四项为 77.5%。",
  "gen.sameTitle": "同型号机器人",
  "gen.dm05Label": "DM0.5 · 4 项任务",
  "gen.bagTitle": "单项装袋",
  "gen.expandTitle": "4 → 8 项任务",
  "gen.origLabel": "原 4 项任务",
  "gen.addedLabel": "新增 4 项任务",
  "gen.origSub": "原 4 项 · 扩展前 → 扩展后",
  "gen.addedSub": "新增 4 项 · 扩展后",
  "gen.casesLabel": "未见物体定性案例",
  "gen.train": "训练机",
  "gen.held": "留出机",
  "gen.towel": "叠毛巾",
  "gen.towelAria": "叠毛巾视频",
  "gen.mean": "平均",
  "gen.figAlt": "四项原任务及四项新增任务的场景",
  "gen.before": "扩展前",
  "gen.after": "扩展后",
  "gen.spoon": "勺子入抽屉",
  "gen.eggs": "装鸡蛋关盒",
  "gen.eggsAria": "装鸡蛋关盒视频",
  "gen.brushAria": "刷子重抓视频",
  "gen.brush": "刷子重试恢复抓取",
  "gen.hatAria": "帽子调整视频",
  "gen.hat": "帽子需人工调整位姿",
  "gen.bottleAria": "瓶子抓取失败视频",
  "gen.bottle": "瓶子抓取失败",
  "scale.title": "多机规模扩展性能",
  "scale.desc":
    "在取书并翻开任务上将并发真机数从 1 台扩展至 16 台，云端训练无阻塞加速收敛，自主成功率由 5/10 提升至 9/10（平均分 75 → 92）。",
  "scale.robot": "取书并打开",
  "scale.robot1": "1 台机器人",
  "scale.robot2": "4 台机器人",
  "scale.robot3": "8 台机器人",
  "scale.robot4": "16 台机器人",
  "scale.figAlt": "一至十六台真机的学习趋势",
  "sys.title": "云端算力与系统基准",
  "sys.desc":
    "解耦推理与训练 GPU 池支持 16× H200 吞吐与延迟按需权衡；逐机网关隔离保障多网关重启期间训练不中断，SDK 调度延迟仅 13.06–13.69 ms。",
  "scale.faultTitle": "系统韧性与速度",
  "scale.fault": "4 网关重启期间持续完成训练步",
  "scale.dispatch": "SDK 调度延迟",
  "scale.suffix": "RTX 4090 动作专家加速",
  "ev.la": "DexLoop 学习闭环",
  "ev.tt": "云端 GPU 配比权衡（16× H200）",
  "ev.ta": "GPU 资源配置对比",
  "ev.tthrough": "训练吞吐量 · 样本/秒",
  "ev.tlat": "客户端端到端中位延迟 · 毫秒",
  "ev.samples": "样本/秒",
  "ev.ms": "毫秒 · 客户端端到端中位延迟",
  "ev.point": "吞吐 +36% · 延迟 7.9×",
  "explore.title": "交互式 3D 工作台",
  "explore.desc":
    "点击 Dexmal Mirror 桌面任务方块，观看双臂抓取并回放对应实机视频。",
  "explore.launch": "打开 3D 工作台",
  "explore.videos": "交互式 3D 工作台",
  "explore.scene": "3D 工作台",
  "explore.close": "关闭",
  "footer.top": "回到顶部 ↑",
};
const taskEn = [
  "Stack Bowls",
  "Place Objects into Desk Drawer",
  "Put the Shoes Back",
  "Hold the Tray with Both Hands",
  "Tie a Knot",
  "Fold the Clothes",
  "Untie the Shoelaces",
  "Tidy Up the Makeup Table",
  "Put in Pen Container",
  "Sweep the Trash",
  "Store Glasses",
  "Pack Cardboard Box",
  "Make Sandwich",
  "Pack Backpack and Zip",
  "Organize Toolbox",
  "Bag Tabletop Objects",
];
const taskZh = [
  "叠碗",
  "把物品放入抽屉",
  "鞋子归位",
  "双手托盘",
  "打结",
  "叠衣服",
  "解鞋带",
  "整理化妆台",
  "笔入笔筒",
  "清扫垃圾",
  "收纳眼镜",
  "装纸箱",
  "制作三明治",
  "装背包并拉链",
  "整理工具箱",
  "物品装袋",
];
taskEn.forEach((x, i) => (en["task." + i] = x));
taskZh.forEach((x, i) => (zh["task." + i] = x));
for (let i = 0; i < 16; i++) {
  en[`bar.${i}`] = en[`task.${i}`];
  zh[`bar.${i}`] = zh[`task.${i}`];
}
Object.assign(en, {
  "bar.1": "Fill Desk Drawer",
  "bar.2": "Put Shoes Back",
  "bar.3": "Hold Tray with Both Hands",
  "bar.6": "Untie Shoelaces",
  "bar.7": "Tidy Makeup Table",
  "bar.8": "Put Pens in Container",
  "bar.9": "Sweep Trash",
  "bar.11": "Pack Cardboard Box",
  "bar.13": "Pack Backpack and Zip",
  "bar.15": "Bag Tabletop Objects",
});
const translations = { en, zh };
const CHINESE_ENABLED = false;
let currentLanguage = "en";
function setLanguage(lang, updateUrl = true) {
  currentLanguage = CHINESE_ENABLED && translations[lang] ? lang : "en";
  document.documentElement.lang = currentLanguage;
  const dict = translations[currentLanguage];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    let v = dict[el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll(".result-bar").forEach((bar) => {
    const task = Number(bar.dataset.selectTask);
    bar.setAttribute(
      "aria-label",
      `${dict[`task.${task}`]} · ${bar.querySelector(".result-bar-value").textContent}`,
    );
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    let v = dict[el.dataset.i18nAria];
    if (v !== undefined) el.setAttribute("aria-label", v);
  });
  document.querySelectorAll(".wf-bar-group[role=img]").forEach((group) => {
    const metric =
      group.dataset.wfMetric === "time"
        ? dict["wf.timeChart"]
        : dict["wf.successChart"];
    const names = [dict["wf.offlineShort"], dict["wf.iter"], "Full DexLoop"];
    const values = [...group.querySelectorAll(".wf-value")].map(
      (item, index) => `${names[index]} ${item.textContent.trim()}`,
    );
    group.setAttribute("aria-label", `${metric}: ${values.join("; ")}`);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    let v = dict[el.dataset.i18nAlt];
    if (v !== undefined) el.alt = v;
  });
  document
    .querySelectorAll("[data-lang]")
    .forEach((btn) =>
      btn.setAttribute(
        "aria-pressed",
        String(btn.dataset.lang === currentLanguage),
      ),
    );
  document.title = "DexLoop";
  const directVideoLink = document.getElementById("direct-video");
  if (directVideoLink)
    directVideoLink.href = `./playground/?lang=${currentLanguage}&mode=video`;
  try {
    localStorage.setItem("ark-site-language", currentLanguage);
  } catch {}
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set("lang", currentLanguage);
    history.replaceState(null, "", url);
  }
  if (window.featureReady) updateFeaturedLabels();
  if (window.updateHeroMotionLabel) window.updateHeroMotionLabel();
}
const urlLang = new URL(location.href).searchParams.get("lang");
let saved = "en";
try {
  saved = localStorage.getItem("ark-site-language") || "en";
} catch {}
setLanguage(urlLang || saved, false);
const heroWallVideo = document.getElementById("hero-wall-video");
const heroMotionToggle = document.getElementById("hero-motion-toggle");
if (heroWallVideo && heroMotionToggle) {
  const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
  let inView = true;
  let userPaused = false;
  let userOptedIn = false;
  let ready = false;
  let failed = false;
  let idleReady = false;
  const constrained = () =>
    motionQuery.matches || navigator.connection?.saveData;
  const updateLabel = () => {
    const key = heroWallVideo.paused ? "hero.resume" : "hero.pause";
    const label = translations[currentLanguage][key];
    heroMotionToggle.textContent = label;
    heroMotionToggle.setAttribute("aria-label", label);
  };
  window.updateHeroMotionLabel = updateLabel;
  const syncMotion = async () => {
    if (
      document.hidden ||
      !inView ||
      (document.querySelector("[data-deck]")?.dataset.deckIndex || "0") !==
        "0" ||
      userPaused ||
      failed ||
      (!idleReady && !userOptedIn) ||
      (constrained() && !userOptedIn)
    ) {
      heroWallVideo.pause();
      updateLabel();
      return;
    }
    if (!ready) {
      const source = heroWallVideo.querySelector("source[data-src]");
      source.src = source.dataset.src;
      heroWallVideo.load();
      ready = true;
    }
    try {
      await heroWallVideo.play();
      if (document.hidden || !inView || userPaused) heroWallVideo.pause();
    } catch {
      failed = true;
      heroWallVideo.pause();
    }
    updateLabel();
  };
  heroMotionToggle.addEventListener("click", () => {
    if (!heroWallVideo.paused) userPaused = true;
    else {
      userPaused = false;
      userOptedIn = true;
      failed = false;
    }
    syncMotion();
  });
  document.addEventListener("visibilitychange", syncMotion);
  if (motionQuery.addEventListener)
    motionQuery.addEventListener("change", syncMotion);
  else motionQuery.addListener?.(syncMotion);
  updateLabel();
  if (typeof IntersectionObserver === "function") {
    const wallObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncMotion();
      },
      { threshold: 0.05 },
    );
    wallObserver.observe(heroWallVideo.closest(".hero"));
    const begin = () => {
      idleReady = true;
      syncMotion();
    };
    if ("requestIdleCallback" in window)
      requestIdleCallback(begin, { timeout: 1500 });
    else setTimeout(begin, 800);
  } else {
    const hero = heroWallVideo.closest(".hero");
    const refreshVisibility = () => {
      const bounds = hero.getBoundingClientRect();
      inView = bounds.bottom > 0 && bounds.top < window.innerHeight;
      syncMotion();
    };
    window.addEventListener("scroll", refreshVisibility, { passive: true });
    window.addEventListener("resize", refreshVisibility, { passive: true });
    refreshVisibility();
  }
  window.syncHeroMotion = syncMotion;
}
document
  .querySelectorAll("[data-lang]")
  .forEach((btn) =>
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang)),
  );
const nav = document.getElementById("header-nav");
const menu = document.querySelector(".menu-toggle");
menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menu?.setAttribute("aria-expanded", "false");
  }),
);
const deck = document.querySelector("[data-deck]");
if (deck) {
  const slides = [...deck.querySelectorAll("[data-deck-slide]")];
  const jumps = [...deck.querySelectorAll("[data-deck-go]")];
  const prev = deck.querySelector("[data-deck-prev]");
  const next = deck.querySelector("[data-deck-next]");
  const deckHashes = ["#main", "#research", "#architecture", "#learning"];
  let index = Math.max(0, deckHashes.indexOf(location.hash));
  const header = document.querySelector(".site-header");
  const deckTop = () => Math.max(0, scrollY + deck.getBoundingClientRect().top);
  const onDeck = () => {
    const rect = deck.getBoundingClientRect();
    const headerHeight = header?.offsetHeight || 0;
    return rect.top <= 48 && rect.bottom > headerHeight + 80;
  };
  const syncHeader = () => {
    header?.classList.toggle("is-scrolled", scrollY > 24);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
  const updateNav = () => {
    nav?.querySelectorAll('a[href^="#"]').forEach((link) => {
      const active =
        onDeck() && link.getAttribute("href") === deckHashes[index];
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };
  const setSlide = (target, options = {}) => {
    const selected = Math.max(0, Math.min(slides.length - 1, target));
    const focusLeftBehind =
      selected !== index && slides[index]?.contains(document.activeElement);
    index = selected;
    deck.dataset.deckIndex = String(index);
    deck.style.setProperty("--deck-index", String(index));
    slides.forEach((slide, n) => {
      slide.classList.toggle("is-current", n === index);
      slide.inert = n !== index;
      if (n === index) slide.removeAttribute("aria-hidden");
      else slide.setAttribute("aria-hidden", "true");
    });
    if (focusLeftBehind) {
      const heading = slides[index].querySelector("h1, h2");
      if (heading) {
        heading.tabIndex = -1;
        queueMicrotask(() => {
          if (slides[index].contains(heading))
            heading.focus({ preventScroll: true });
        });
      }
    }
    jumps.forEach((button) => {
      if (Number(button.dataset.deckGo) === index)
        button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    if (prev) prev.disabled = index === 0;
    if (next) next.disabled = index === slides.length - 1;
    if (options.history) {
      const url = new URL(location.href);
      url.hash = deckHashes[index];
      history[options.history + "State"](null, "", url);
    }
    if (options.scroll)
      window.scrollTo({
        top: deckTop(),
        behavior: options.smooth ? "smooth" : "instant",
      });
    updateNav();
    window.syncHeroMotion?.();
    window.dispatchEvent(
      new CustomEvent("ark:deck-change", { detail: { index } }),
    );
  };
  deck.dataset.deckDragging = "";
  deck.dataset.deckReady = "";
  setSlide(index);
  if (deckHashes.includes(location.hash))
    requestAnimationFrame(() => setSlide(index, { scroll: true }));
  const navigateDeck = (target, history = "replace") => {
    if (target === index && onDeck()) return;
    setSlide(target, {
      history,
      scroll: true,
      smooth: !matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  };
  prev?.addEventListener("click", () => navigateDeck(index - 1));
  next?.addEventListener("click", () => navigateDeck(index + 1));
  jumps.forEach((button) =>
    button.addEventListener("click", () =>
      navigateDeck(Number(button.dataset.deckGo), "push"),
    ),
  );
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    const target = deckHashes.indexOf(hash);
    if (target < 0) return;
    event.preventDefault();
    nav?.classList.remove("is-open");
    menu?.setAttribute("aria-expanded", "false");
    navigateDeck(target, "push");
  });
  const syncHash = () => {
    const target = deckHashes.indexOf(location.hash);
    if (target >= 0) setSlide(target, { scroll: true });
    else updateNav();
  };
  window.addEventListener("popstate", syncHash);
  window.addEventListener("hashchange", syncHash);
  window.addEventListener("scroll", updateNav, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (
      !onDeck() ||
      !["ArrowLeft", "ArrowRight"].includes(event.key) ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    const focused = document.activeElement;
    const deckControl = focused?.closest?.(
      "[data-deck-go], [data-deck-prev], [data-deck-next]",
    );
    if (
      !deckControl &&
      focused?.closest?.(
        'input, textarea, select, summary, [contenteditable], [role="slider"], [data-step], a, button, video, iframe',
      )
    )
      return;
    const target = index + (event.key === "ArrowRight" ? 1 : -1);
    if (target < 0 || target >= slides.length) return;
    event.preventDefault();
    navigateDeck(target);
  });
  let start = null;
  let suppressClick = false;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (!start) delete deck.dataset.deckDragging;
    }),
  );
  const interactive = (target) =>
    target.closest?.(
      'a, button, input, textarea, select, summary, video, iframe, [contenteditable], [role="slider"]',
    );
  deck.addEventListener("pointerdown", (event) => {
    if (
      !onDeck() ||
      (event.pointerType === "touch" && !event.isPrimary) ||
      interactive(event.target) ||
      (event.pointerType === "mouse" && event.button !== 0)
    )
      return;
    start = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      horizontal: false,
    };
  });
  document.addEventListener("pointermove", (event) => {
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (
      !start.horizontal &&
      Math.abs(dx) > 12 &&
      Math.abs(dx) > Math.abs(dy) * 1.25
    )
      start.horizontal = true;
    if (!start.horizontal) return;
    if (event.cancelable) event.preventDefault();
    deck.dataset.deckDragging = "";
    deck.style.setProperty("--deck-drag", `${dx}px`);
  });
  const endDrag = (event) => {
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x;
    if (start.horizontal) {
      suppressClick = true;
      setTimeout(() => {
        suppressClick = false;
      }, 400);
      if (Math.abs(dx) > Math.min(90, deck.clientWidth * 0.15))
        navigateDeck(index + (dx < 0 ? 1 : -1));
    }
    start = null;
    deck.style.removeProperty("--deck-drag");
    delete deck.dataset.deckDragging;
  };
  document.addEventListener("pointerup", endDrag);
  document.addEventListener("pointercancel", endDrag);
  deck.addEventListener(
    "click",
    (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true,
  );
  let lastWheel = -Infinity;
  deck.addEventListener(
    "wheel",
    (event) => {
      if (performance.now() - lastWheel < 550) return;
      if (
        !onDeck() ||
        Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.5 ||
        Math.abs(event.deltaX) < 18 ||
        event.ctrlKey
      )
        return;
      const target = index + (event.deltaX > 0 ? 1 : -1);
      if (target < 0 || target >= slides.length) return;
      event.preventDefault();
      lastWheel = performance.now();
      navigateDeck(target);
    },
    { passive: false },
  );
}
const progress = document.getElementById("reading-progress-bar");
addEventListener(
  "scroll",
  () => {
    let max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  },
  { passive: true },
);
const taskVideo = [
  "stack-bowls-3",
  "drawer",
  "shoes",
  "tray",
  "knot",
  "fold-clothes",
  "shoelaces",
  "makeup-bag",
  "pen-handover",
  "sweep-trash",
  "glasses",
  "cardboard-box",
  "make-sandwich",
  "pack-backpack",
  "pack-toolbox",
  "bag-objects",
];
const taskPoster = [
  "stack-bowls-3",
  "drawer",
  "shoes",
  "tray",
  "knot",
  "fold-clothes",
  "shoelaces",
  "makeup-bag",
  "pen-handover",
  "sweep-trash",
  "glasses",
  "cardboard-box",
  "make-sandwich",
  "pack-backpack",
  "pack-toolbox",
  "bag-objects",
];
const taskSuccess = [
  20, 20, 20, 20, 20, 18, 18, 18, 18, 18, 19, 19, 18, 18, 18, 16,
];
const taskHours = [
  "4.3",
  "6.5",
  "7.3",
  "3.4",
  "5.2",
  "10.3",
  "9.9",
  "5.6",
  "4.7",
  "1.5",
  "15.9",
  "23.7",
  "9.9",
  "12.1",
  "15.1",
  "17.2",
];
const taskScore = [
  100, 100, 100, 100, 100, 92, 95, 98, 98, 95, 96, 98, 96, 90, 95, 90,
];
let selectedTask = 0;
const featuredVideo = document.getElementById("featured-video");
const featuredStill = document.getElementById("featured-still");
const featuredState = document.getElementById("featured-media-state");
const manualVideoErrors = new WeakMap();
const bars = document.getElementById("results-bars");
function updateFeaturedLabels() {
  const dict = translations[currentLanguage];
  document.getElementById("featured-title").textContent =
    dict["task." + selectedTask];
  document.getElementById("featured-success").textContent =
    taskSuccess[selectedTask] + "/20";
  document.getElementById("featured-hours").textContent =
    taskHours[selectedTask] + " h";
  document.getElementById("featured-score").textContent =
    taskScore[selectedTask] + "/100";
  if (!featuredState.hidden)
    featuredState.textContent = taskVideo[selectedTask]
      ? dict["results.mediaError"]
      : dict["results.still"];
}
function renderFeatured(play = false) {
  if (!featuredVideo || !bars) return;
  const src = taskVideo[selectedTask];
  const source = featuredVideo.querySelector("source");
  featuredVideo.pause();
  source.removeAttribute("src");
  if (src) source.src = `./assets/media/videos/${src}.mp4`;
  featuredVideo.removeAttribute("src");
  clearManualVideoError(featuredVideo);
  if (window.featureReady) featuredVideo.load();
  featuredVideo.poster = src
    ? `./assets/media/tasks/video-${taskPoster[selectedTask]}.jpg`
    : "";
  featuredVideo.hidden = !src;
  featuredStill.hidden = Boolean(src);
  featuredStill.src = src
    ? `./assets/media/tasks/video-${taskPoster[selectedTask]}.jpg`
    : "./assets/media/tasks/cardboard-box.webp";
  featuredState.hidden = Boolean(src);
  updateFeaturedLabels();
  bars.querySelectorAll(".result-bar").forEach((bar) => {
    const active = Number(bar.dataset.selectTask) === selectedTask;
    bar.classList.toggle("is-selected", active);
    bar.setAttribute("aria-pressed", String(active));
  });
  if (src && play) {
    const taskAtPlay = selectedTask;
    featuredVideo.muted = true;
    featuredVideo.play().catch((error) => {
      if (selectedTask === taskAtPlay && error.name !== "AbortError")
        showManualVideoError(featuredVideo);
    });
  }
}
renderFeatured();
window.featureReady = true;
bars?.addEventListener("click", (event) => {
  const bar = event.target.closest(".result-bar");
  if (!bar) return;
  selectedTask = Number(bar.dataset.selectTask);
  renderFeatured(true);
});
const taskFilter = document.getElementById("task-filter");
taskFilter?.addEventListener("change", () => {
  bars.querySelectorAll(".result-bar").forEach((bar) => {
    bar.hidden =
      taskFilter.value !== "all" && bar.dataset.suite !== taskFilter.value;
  });
  if (bars.querySelector(".result-bar.is-selected[hidden]")) {
    selectedTask = Number(
      bars.querySelector(".result-bar:not([hidden])").dataset.selectTask,
    );
    renderFeatured();
  }
});
let sortByFailures = false;
document.getElementById("sort-tasks")?.addEventListener("click", (event) => {
  sortByFailures = !sortByFailures;
  [...bars.children]
    .sort((a, b) =>
      sortByFailures
        ? Number(b.dataset.fail) - Number(a.dataset.fail) ||
          Number(a.dataset.selectTask) - Number(b.dataset.selectTask)
        : Number(a.dataset.selectTask) - Number(b.dataset.selectTask),
    )
    .forEach((bar) => bars.append(bar));
  event.currentTarget.setAttribute("aria-pressed", String(sortByFailures));
});
const launch = document.getElementById("launch-explorer"),
  close = document.getElementById("close-explorer"),
  live = document.getElementById("explore-live"),
  preview = document.getElementById("explore-preview");

launch?.addEventListener("click", () => {
  preview.hidden = true;
  live.hidden = false;
  const host = document.getElementById("explore-frame");
  if (!host.firstChild) {
    const frame = document.createElement("iframe");
    frame.title = "DexLoop interactive task explorer";
    frame.src = `./playground/?embed=1&lang=${currentLanguage}`;
    frame.loading = "lazy";
    host.append(frame);
  }
  live.scrollIntoView({ behavior: "smooth", block: "start" });
});
close?.addEventListener("click", () => {
  live.hidden = true;
  preview.hidden = false;
  document.getElementById("explore-frame").replaceChildren();
  launch.focus();
});
function clearManualVideoError(video) {
  const retry = manualVideoErrors.get(video);
  if (retry) retry.hidden = true;
}
function showManualVideoError(video) {
  if (video === featuredVideo && !taskVideo[selectedTask]) return;
  const retry = manualVideoErrors.get(video);
  if (retry) retry.hidden = false;
}
document
  .querySelectorAll("#featured-video, .case-grid video, .gen-task-media video")
  .forEach((video) => {
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "manual-video-retry";
    retry.hidden = true;
    retry.dataset.i18n = "media.retry";
    retry.textContent = translations[currentLanguage]["media.retry"];
    video.insertAdjacentElement("afterend", retry);
    manualVideoErrors.set(video, retry);
    retry.addEventListener("click", () => {
      clearManualVideoError(video);
      video.load();
      video.play().catch(() => showManualVideoError(video));
    });
    video.addEventListener("error", () => showManualVideoError(video));
    video.querySelector("source")?.addEventListener("error", () => showManualVideoError(video));
    video.addEventListener("playing", () => clearManualVideoError(video));
  });

const wfViewButtons = document.querySelectorAll("[data-wf-view]");
wfViewButtons.forEach((button) =>
  button.addEventListener("click", () => {
    const view = button.dataset.wfView;
    document.getElementById("wf-chart-view").hidden = view !== "chart";
    document.getElementById("wf-table-view").hidden = view !== "table";
    wfViewButtons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
  }),
);

if (wfViewButtons.length === 2 && document.getElementById("wf-table-view")) {
  document.documentElement.classList.add("js");
}

// Floating bottom-left chapter pill: compact at rest, expands upward on hover/click.
const chapterRail = document.getElementById("chapter-rail");
const chapterRailToggle = document.getElementById("chapter-rail-toggle");
const railCurrentNum = document.getElementById("rail-current-num");
const railCurrentName = document.getElementById("rail-current-name");
const railLinks = [...document.querySelectorAll(".rail-link[data-rail-target]")];
if (chapterRail && railLinks.length) {
  const railSections = railLinks
    .map((link) => document.getElementById(link.dataset.railTarget))
    .filter(Boolean);
  const heroDeck = document.querySelector(".home-deck");

  const setActiveRail = (id) => {
    chapterRail.dataset.activeChapter = id;
    railLinks.forEach((link, idx) => {
      const active = link.dataset.railTarget === id;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
        if (railCurrentNum) {
          railCurrentNum.textContent = `${String(idx + 1).padStart(2, "0")}/${String(railLinks.length).padStart(2, "0")}`;
        }
        if (railCurrentName) {
          const textEl = link.querySelector(".rail-text");
          if (textEl) railCurrentName.textContent = textEl.textContent;
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateRail = () => {
    const deckBottom = heroDeck ? heroDeck.getBoundingClientRect().bottom : 0;
    const exploreEl = document.getElementById("explore");
    const exploreTop = exploreEl ? exploreEl.getBoundingClientRect().top : Infinity;
    chapterRail.classList.toggle(
      "is-visible",
      deckBottom < window.innerHeight * 0.45 && exploreTop > window.innerHeight * 0.8,
    );
    const pivot = window.innerHeight * 0.32;
    let current = railSections[0]?.id;
    for (const sec of railSections) {
      if (sec.getBoundingClientRect().top <= pivot) current = sec.id;
    }
    if (current) setActiveRail(current);
  };

  window.addEventListener("scroll", updateRail, { passive: true });
  window.addEventListener("resize", updateRail, { passive: true });
  updateRail();

  chapterRailToggle?.addEventListener("click", () => {
    const open = chapterRail.classList.toggle("is-open");
    chapterRailToggle.setAttribute("aria-expanded", String(open));
  });
  railLinks.forEach((link) =>
    link.addEventListener("click", () => {
      chapterRail.classList.remove("is-open");
      chapterRailToggle?.setAttribute("aria-expanded", "false");
    }),
  );
  document.addEventListener("click", (event) => {
    if (!chapterRail.contains(event.target)) {
      chapterRail.classList.remove("is-open");
      chapterRailToggle?.setAttribute("aria-expanded", "false");
    }
  });
}

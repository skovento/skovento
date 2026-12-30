import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WebGLRenderer } from "three";
import { createArt, type Stage } from "./scene";

export function start() {
  gsap.registerPlugin(ScrollTrigger);
  const elements = Array.from(
    document.querySelectorAll<HTMLElement>("[data-model]"),
  );
  const stages = elements.map((el) => ({
    el,
    stage: el.dataset.model as Stage,
    progress: 0,
    visible: 0,
  }));
  const context = gsap.context(() => {
    for (const s of stages) {
      const home = s.stage === "fold";
      gsap.fromTo(
        s,
        { progress: home ? 0 : -1 },
        {
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: s.el,
            start: home ? "top top" : "top bottom",
            end: "bottom top",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        },
      );
    }
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
      gsap.from(el, {
        y: 34,
        autoAlpha: 0.22,
        duration: 0.78,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 96%", once: true },
      });
    });
    gsap.to(".progress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  });
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return () => context.revert();
  const renderer = new WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  renderer.setClearColor(0x000000, 0);
  const art = createArt();
  let current: (typeof stages)[number] | undefined;
  let x = 0,
    y = 0,
    mx = 0,
    my = 0,
    elapsed = 0,
    frame = 0,
    previous = 0;
  const resize = () => {
    if (!current) return;
    renderer.setPixelRatio(
      innerWidth < 760
        ? Math.min(devicePixelRatio, 1.35)
        : gsap.utils.clamp(1.4, 1.7, devicePixelRatio),
    );
    renderer.setSize(current.el.clientWidth, current.el.clientHeight, false);
  };
  const sizeObserver = new ResizeObserver(resize);
  const point = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !current) return;
    const rect = current.el.getBoundingClientRect();
    x = gsap.utils.clamp(-1, 1, ((e.clientX - rect.left) / rect.width) * 2 - 1);
    y = gsap.utils.clamp(-1, 1, ((e.clientY - rect.top) / rect.height) * 2 - 1);
  };
  function draw(now: number) {
    if (!current || document.hidden) return;
    frame = requestAnimationFrame(draw);
    const delta = now - previous;
    if (delta < (innerWidth < 760 ? 32 : 16)) return;
    previous = now;
    elapsed += Math.min(delta, 50) / 1000;
    mx += (x - mx) * 0.075;
    my += (y - my) * 0.075;
    art.pose(current.stage, current.progress, elapsed, mx, my);
    renderer.render(art.scene, art.camera);
    if (!current.el.classList.contains("ready"))
      current.el.classList.add("ready");
  }
  function activate() {
    const visible = stages
      .filter((s) => s.visible > 0)
      .sort((a, b) => b.visible - a.visible)[0];
    if (visible === current) return;
    current?.el.classList.remove("ready");
    sizeObserver.disconnect();
    cancelAnimationFrame(frame);
    current = visible;
    if (!current) {
      canvas.remove();
      return;
    }
    current.el.append(canvas);
    resize();
    sizeObserver.observe(current.el);
    elapsed = mx = my = x = y = 0;
    frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const item = stages.find((s) => s.el === entry.target);
        if (item) item.visible = entry.intersectionRatio;
      }
      activate();
    },
    { threshold: [0, 0.02, 0.1, 0.25, 0.5, 0.75, 1] },
  );
  elements.forEach((el) => observer.observe(el));
  const visibility = () => {
    cancelAnimationFrame(frame);
    if (!document.hidden && current) frame = requestAnimationFrame(draw);
  };
  const lost = () => {
    cancelAnimationFrame(frame);
    current?.el.classList.remove("ready");
  };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", visibility);
  window.addEventListener("pointermove", point, { passive: true });
  document.addEventListener("visibilitychange", visibility);
  return () => {
    context.revert();
    observer.disconnect();
    sizeObserver.disconnect();
    lost();
    document.removeEventListener("visibilitychange", visibility);
    window.removeEventListener("pointermove", point);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", visibility);
    canvas.remove();
    art.dispose();
    renderer.dispose();
  };
}

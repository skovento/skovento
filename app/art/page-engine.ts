import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

/** Smooth scrolling, type and scroll effects. Returns a function that undoes them. */
export function start() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const undo: (() => void)[] = [];
  const root = document.documentElement;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const lenis = new Lenis({
    lerp: 0.11,
    anchors: {
      offset: -parseFloat(getComputedStyle(root).scrollPaddingTop) || 0,
    },
    stopInertiaOnNavigate: true,
  });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  undo.push(() => {
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  });

  const splits: SplitText[] = [];
  const context = gsap.context(() => {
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
    // Coloured light behind the glass drifts as the page moves.
    gsap.utils.toArray<HTMLElement>(".ambient i").forEach((el, i) =>
      gsap.to(el, {
        yPercent: [-60, 70, -45][i],
        xPercent: [45, -55, -30][i],
        ease: "none",
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      }),
    );
    // The hero recedes like a sheet of glass as the next section arrives.
    const hero = document.querySelector(".hero");
    if (hero)
      gsap.to(".hero .copy", {
        yPercent: 16,
        scale: 0.94,
        autoAlpha: 0.15,
        transformOrigin: "left center",
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "30% top",
          end: "bottom top",
          scrub: true,
        },
      });
    gsap.utils.toArray<HTMLElement>(".review").forEach((el) =>
      gsap.from(el, {
        scale: 0.92,
        rotationX: 7,
        y: 70,
        transformPerspective: 1100,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "top 68%",
          scrub: 0.6,
        },
      }),
    );
  });
  undo.push(() => context.revert());

  // Headings are set word by word, settling from a light weight into the final one.
  let live = true;
  document.fonts.ready.then(() => {
    if (!live) return;
    context.add(() => {
      gsap.utils
        .toArray<HTMLElement>("main h2, .inner h1, .contactPage h1")
        .forEach((el) => {
          const split = SplitText.create(el, { type: "words", aria: "none" });
          splits.push(split);
          const words = split.words as HTMLElement[];
          // Hold the final width, so changing weight cannot move the line breaks.
          const widths = words.map(
            (word) => word.getBoundingClientRect().width,
          );
          words.forEach((word, i) => {
            word.style.width = Math.ceil(widths[i] * 10) / 10 + "px";
            word.style.whiteSpace = "nowrap";
          });
          gsap.from(words, {
            fontWeight: 200,
            yPercent: 55,
            rotationX: -65,
            autoAlpha: 0,
            transformPerspective: 700,
            transformOrigin: "50% 100%",
            duration: 0.95,
            stagger: 0.055,
            ease: "power3.out",
            scrollTrigger:
              el.tagName === "H1"
                ? undefined
                : { trigger: el, start: "top 90%", once: true },
            onComplete: () => split.revert(),
          });
        });
      ScrollTrigger.batch(".reveal:not(.review):not(:has(> h2))", {
        start: "top 95%",
        once: true,
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 46,
            scale: 0.965,
            autoAlpha: 0.1,
            duration: 0.9,
            stagger: 0.07,
            ease: "expo.out",
            clearProps: "transform,opacity,visibility",
          }),
      });
      ScrollTrigger.refresh();
    });
    if (mouse) type();
  });
  undo.push(() => {
    live = false;
    splits.forEach((split) => split.revert());
  });

  /** The homepage headline thins under the pointer, as if seen through a lens, letter by letter. */
  function type() {
    const headline = document.querySelector<HTMLElement>(".headline");
    const hero = headline?.closest<HTMLElement>(".hero");
    const heading = headline?.closest("h1");
    if (!headline || !hero || !heading) return;
    heading.setAttribute("aria-label", heading.textContent ?? "");
    const split = SplitText.create(headline.querySelectorAll(".line"), {
      type: "words,chars",
      aria: "none",
    });
    const chars = (split.chars as HTMLElement[]).map((el) => ({
      el,
      weight: 760,
      aim: 760,
    }));
    let frame = 0;
    const run = () => {
      frame = 0;
      let moving = false;
      for (const char of chars) {
        const gap = char.aim - char.weight;
        if (Math.abs(gap) < 1) continue;
        moving = true;
        char.weight += gap * 0.16;
        char.el.style.fontWeight = String(Math.round(char.weight));
      }
      if (moving) frame = requestAnimationFrame(run);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(run);
    };
    const near = (event: PointerEvent) => {
      for (const char of chars) {
        const box = char.el.getBoundingClientRect();
        const distance = Math.hypot(
          event.clientX - box.left - box.width / 2,
          event.clientY - box.top - box.height / 2,
        );
        char.aim = 800 - 560 * Math.max(0, 1 - distance / 270) ** 1.2;
      }
      wake();
    };
    const away = () => {
      for (const char of chars) char.aim = 760;
      wake();
    };
    hero.addEventListener("pointermove", near, { passive: true });
    hero.addEventListener("pointerleave", away);
    undo.push(() => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", near);
      hero.removeEventListener("pointerleave", away);
      split.revert();
      heading.removeAttribute("aria-label");
    });
  }

  // One listener moves the highlight on whichever glass surface is under the pointer.
  const light = (event: PointerEvent) => {
    const surface = (event.target as Element).closest?.<HTMLElement>(".lit");
    if (!surface) return;
    const box = surface.getBoundingClientRect();
    surface.style.setProperty("--x", event.clientX - box.left + "px");
    surface.style.setProperty("--y", event.clientY - box.top + "px");
  };
  if (mouse) {
    window.addEventListener("pointermove", light, { passive: true });
    undo.push(() => window.removeEventListener("pointermove", light));
  }
  return () => undo.reverse().forEach((fn) => fn());
}

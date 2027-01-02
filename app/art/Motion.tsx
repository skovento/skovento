"use client";

import { useEffect, useRef } from "react";
import { Pause, Play } from "lucide-react";

export function Motion() {
  const control = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const button = control.current!;
    const root = document.documentElement;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: { saveData: boolean } }
    ).connection;
    let release: (() => void) | undefined;
    let revision = 0;
    let paused = Boolean(connection?.saveData);
    try {
      paused ||= localStorage.getItem("skovento-motion") === "paused";
    } catch {}
    function update() {
      const id = ++revision;
      release?.();
      release = undefined;
      const disabled = paused || media.matches;
      root.classList.toggle("quiet", disabled);
      button.hidden = media.matches;
      button.setAttribute(
        "aria-label",
        disabled ? "Play animations" : "Pause animations",
      );
      if (disabled) return;
      const jobs = [import("./page-engine")];
      if (document.querySelector("[data-model]"))
        jobs.push(import("./motion-engine"));
      for (const job of jobs)
        job
          .then(({ start }) => {
            if (revision !== id) return;
            const stop = start();
            const earlier = release;
            release = () => {
              stop();
              earlier?.();
            };
          })
          .catch(() => {
            /* Keep the server-rendered page if an effect cannot load. */
          });
    }
    function toggle() {
      paused = !paused;
      try {
        localStorage.setItem("skovento-motion", paused ? "paused" : "on");
      } catch {}
      update();
    }
    button.addEventListener("click", toggle);
    update();
    media.addEventListener("change", update);
    return () => {
      revision++;
      release?.();
      button.removeEventListener("click", toggle);
      media.removeEventListener("change", update);
      root.classList.remove("quiet");
    };
  }, []);
  return (
    <button
      ref={control}
      hidden
      aria-label="Pause animations"
      className="motionSwitch"
    >
      <Pause size={15} fill="currentColor" />
      <Play size={15} fill="currentColor" />
    </button>
  );
}

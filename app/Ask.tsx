"use client";

import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { questions } from "@/lib/questions";
import { Scene } from "./Scene";

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const id = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);
    });
  });

/**
 * The homepage search: types a question, shows who can help, erases it and moves
 * to the next. It holds while someone points at or focuses the answer, and stands
 * still when animations are paused (`html.quiet`) or reduced.
 */
export function Ask() {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(true);
  const [still, setStill] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  /** How much of the current question is on screen. */
  const typed = useRef(questions[0].question.length);
  const held = useRef(false);
  const { scene, answer, path, label } = questions[index];

  function show(question: string, count: number) {
    typed.current = count;
    if (text.current) text.current.textContent = question.slice(0, count);
    box.current?.style.setProperty("--focus", String(count / question.length));
  }

  useEffect(() => {
    const root = document.documentElement;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setStill(media.matches || root.classList.contains("quiet"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributeFilter: ["class"] });
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const { question } = questions[index];
    if (still) {
      show(question, question.length);
      return;
    }
    const stop = new AbortController();
    const run = async () => {
      const { signal } = stop;
      while (typed.current < question.length) {
        const next = typed.current + 1;
        show(question, next);
        // A short breath between words makes the rhythm feel typed.
        await wait(
          question[next - 1] === " " ? 85 : 34 + (next % 3) * 11,
          signal,
        );
      }
      setAnswered(true);
      await wait(3000, signal);
      while (held.current) await wait(250, signal);
      setAnswered(false);
      await wait(260, signal);
      while (typed.current > 0) {
        show(question, typed.current - 1);
        await wait(13, signal);
      }
      await wait(240, signal);
      setIndex((index + 1) % questions.length);
    };
    run().catch(() => {
      /* Stopped: another question was chosen or animations were paused. */
    });
    return () => stop.abort();
  }, [index, still]);

  function choose(next: number) {
    if (next === index) return;
    show(questions[next].question, 0);
    setAnswered(still);
    setIndex(next);
  }

  return (
    <div
      ref={box}
      role="group"
      aria-label="Questions business owners ask"
      className={answered || still ? "ask answered" : "ask"}
      onPointerEnter={() => (held.current = true)}
      onPointerLeave={() => (held.current = false)}
      onFocus={() => (held.current = true)}
      onBlur={() => (held.current = false)}
    >
      <div className="askField">
        <Search aria-hidden="true" />
        <p>
          <span ref={text}>{questions[0].question}</span>
          <i aria-hidden="true" />
        </p>
      </div>
      <div className="askAnswer sheet">
        <div className="askScene" key={scene}>
          <Scene name={scene} />
        </div>
        <div className="askText">
          <p>{answer}</p>
          <Link className="textLink" href={path}>
            {label} <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="askPick">
        {questions.map(({ question }, i) => (
          <button
            key={question}
            type="button"
            aria-label={question}
            aria-pressed={i === index}
            onClick={() => choose(i)}
          />
        ))}
      </div>
    </div>
  );
}

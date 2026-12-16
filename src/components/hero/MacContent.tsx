"use client";

import { useEffect, useState } from "react";

const lines = [
  { command: "whoami", output: "Leo, full-stack developer" },
  { command: "cat stack.txt", output: "Next.js, TypeScript, Postgres" },
  { command: "ls work/", output: "fdf-go    ont-dashboard\nmenu      home-server" },
  { command: "cat location.txt", output: "Iowa, open to remote" },
];

const SPEED = 45; // milliseconds per letter
const PAUSE = 8; // ticks to wait after each command

// Each line starts when all the lines before it are done.
const timeline = lines.map((line, index) => ({
  ...line,
  start: lines
    .slice(0, index)
    .reduce((sum, previous) => sum + previous.command.length + PAUSE, 0),
}));

const TOTAL = lines.reduce((sum, line) => sum + line.command.length + PAUSE, 0);

export function MacContent() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (tick >= TOTAL) return;

    const id = setTimeout(() => {
      const skip = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTick(skip ? TOTAL : tick + 1);
    }, SPEED);

    return () => clearTimeout(id);
  }, [tick]);

  return (
    <div className="space-y-8">
      {timeline.map((line) => {
        const letters = Math.max(0, tick - line.start);
        const started = tick >= line.start;
        const done = letters > line.command.length;

        return (
          <div key={line.command} className="space-y-2">
            <p className={started ? "" : "opacity-0"}>
              <span className="text-sky-300">$</span>{" "}
              <span>{line.command.slice(0, letters)}</span>
              {started && !done && <Cursor />}
              <span className="opacity-0">{line.command.slice(letters)}</span>
            </p>
            <p
              className={`whitespace-pre-wrap text-zinc-400 ${done ? "" : "opacity-0"}`}
            >
              {line.output}
            </p>
          </div>
        );
      })}

      <p className={tick >= TOTAL ? "" : "opacity-0"}>
        <span className="text-sky-300">$</span> <Cursor blink />
      </p>
    </div>
  );
}

function Cursor({ blink = false }: { blink?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`-mr-2 inline-block h-4 w-2 bg-sky-300 align-middle ${blink ? "motion-safe:animate-pulse" : ""}`}
    />
  );
}
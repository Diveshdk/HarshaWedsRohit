"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Optional ambience: a soft tanpura-style drone synthesised in the browser
 * (no audio files to download). Off by default; the visitor opts in.
 * To use a real recording instead, swap `start()` for an <audio> element.
 */
export default function Ambience({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const master = useRef<GainNode | null>(null);

  const pluck = (ctx: AudioContext, out: AudioNode, freq: number, when: number) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(0.5, when + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, when + 4.2);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(freq * 6, when);
    lp.frequency.exponentialRampToValueAtTime(freq * 2, when + 3);
    lp.Q.value = 2;
    [0, 3].forEach((det) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = freq;
      o.detune.value = det;
      o.connect(lp);
      o.start(when);
      o.stop(when + 4.3);
    });
    lp.connect(g).connect(out);
  };

  const start = async () => {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = ctxRef.current ?? new AC();
    ctxRef.current = ctx;
    await ctx.resume();
    const m = ctx.createGain();
    m.gain.setValueAtTime(0, ctx.currentTime);
    m.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 2);
    m.connect(ctx.destination);
    master.current = m;
    // Pa · Sa' · Sa' · Sa — the classic tanpura cycle (Sa = C#3)
    const sa = 138.59;
    const cycle = [sa * 1.5, sa * 2, sa * 2, sa];
    let i = 0;
    const step = () => {
      pluck(ctx, m, cycle[i % 4], ctx.currentTime + 0.05);
      i++;
    };
    step();
    timer.current = setInterval(step, 950);
  };

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    const ctx = ctxRef.current;
    const m = master.current;
    if (ctx && m) {
      m.gain.cancelScheduledValues(ctx.currentTime);
      m.gain.setValueAtTime(m.gain.value, ctx.currentTime);
      m.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      setTimeout(() => m.disconnect(), 900);
    }
  };

  useEffect(() => () => stop(), []);

  return (
    <button
      type="button"
      onClick={() => {
        if (on) stop();
        else void start();
        setOn(!on);
      }}
      aria-pressed={on}
      className={`flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ivory hover:text-ivory ${className}`}
    >
      <span className="flex h-4 items-end gap-[2px]" aria-hidden>
        {[0.5, 1, 0.7, 0.9].map((hgt, i) => (
          <span
            key={i}
            className="w-[2px] bg-current"
            style={{
              height: on ? `${hgt * 100}%` : "25%",
              transition: "height .4s",
              animation: on ? `flicker ${0.8 + i * 0.2}s ease-in-out infinite` : undefined,
            }}
          />
        ))}
      </span>
      <span>{on ? "Ambience on" : "Play ambience"}</span>
    </button>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { GuestSide } from "@/content/wedding";

type Msg = { from: "you" | "bot"; text: string };

const IDEAS = ["When is the Sangeet?", "Where is the venue?", "What should I wear?"];

/* remembers, for this visit, that the welcome message has already been seen */
const SEEN = "ask-hint-seen";
const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN, "1");
  } catch {}
};

export default function AskAssistant({ side }: { side: GuestSide }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [hint, setHint] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  /* the home page opens on a photograph of the couple: no message over it on smaller screens */
  const onHome = usePathname() === `/${side}`;

  /* the invitation to ask: shown once per visit, for 5 seconds */
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN)) return;
    } catch {}
    const show = setTimeout(() => setHint(true), 0);
    const hide = setTimeout(() => {
      setHint(false);
      markSeen();
    }, 5000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  const dismiss = () => {
    setHint(false);
    markSeen();
  };

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, waiting]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || waiting) return;
    const next: Msg[] = [...messages, { from: "you", text: q }];
    setMessages(next);
    setText("");
    setWaiting(true);
    let reply = "No connection. Please try again.";
    try {
      const r = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ side, messages: next }) });
      const j = await r.json();
      reply = j.answer ?? j.error ?? reply;
    } catch {}
    setMessages([...next, { from: "bot", text: reply }]);
    setWaiting(false);
  }

  if (!open)
    return (
      /* sits above the hero's ambience button, which holds the very corner */
      <div className="fixed bottom-20 right-3 z-40 flex items-center gap-3">
        {hint && (
          <div className={`rise flex max-w-[calc(100vw-6.5rem)] items-center border border-gold bg-ivory text-sm text-maroon shadow-lg ${onHome ? "max-xl:hidden" : ""}`}>
            <button type="button" onClick={() => { dismiss(); setOpen(true); }} className="py-2 pl-3 text-left">
              Ask any question about the wedding
            </button>
            <button type="button" onClick={dismiss} aria-label="Dismiss message" className="px-3 py-2 text-xl leading-none">×</button>
          </div>
        )}
        <button type="button" onClick={() => { dismiss(); setOpen(true); }} aria-label="Ask about the wedding"
          className="ask-glow flex size-14 shrink-0 items-center justify-center rounded-full border border-gold bg-maroon text-sm font-semibold text-ivory">
          Ask
        </button>
      </div>
    );

  return (
    <div role="dialog" aria-label="Ask about the wedding" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="fixed inset-x-3 bottom-3 z-[60] flex max-h-[75svh] flex-col border border-gold bg-ivory shadow-2xl sm:left-auto sm:w-96">
      <div className="flex items-center justify-between bg-maroon px-4 py-2.5 text-ivory">
        <p className="font-display text-xl">Ask about the wedding</p>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="px-2 text-2xl leading-none">×</button>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto px-3 py-3 text-[0.95rem]" aria-live="polite">
        {!messages.length && (
          <div className="flex flex-wrap gap-2">
            {IDEAS.map((i) => (
              <button key={i} type="button" onClick={() => ask(i)} className="border border-gold/70 px-3 py-1.5 text-maroon">{i}</button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <p key={i} className={`w-fit max-w-[85%] whitespace-pre-wrap px-3 py-2 ${m.from === "you" ? "ml-auto bg-maroon text-ivory" : "bg-ivory-deep"}`}>{m.text}</p>
        ))}
        {waiting && <p className="text-ink/60">Thinking…</p>}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); void ask(text); }} className="flex gap-2 border-t border-gold/60 p-2">
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={400} aria-label="Your question" placeholder="Type your question"
          className="min-w-0 flex-1 border border-gold/60 bg-transparent px-3 py-2 text-base focus:border-maroon focus:outline-none" />
        <button type="submit" disabled={waiting} className="bg-maroon px-4 text-ivory disabled:opacity-50">Send</button>
      </form>
      <p className="px-3 pb-2 text-[0.7rem] text-ink/55">AI answers can be wrong. Please don’t type personal details.</p>
    </div>
  );
}

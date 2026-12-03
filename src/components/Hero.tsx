"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, stats } from "@/lib/data";

const NeuralScene = dynamic(() => import("./NeuralScene"), { ssr: false });

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const done = !deleting && text === word;
    const empty = deleting && text === "";
    const t = setTimeout(
      () => {
        if (done) return setDeleting(true);
        if (empty) {
          setDeleting(false);
          return setI((n) => n + 1);
        }
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      },
      done ? 1600 : deleting ? 40 : 80,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return text;
}

export function Hero() {
  const typed = useTyping(profile.roles);

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.3 }}
        className="absolute inset-y-0 right-[-15%] w-full opacity-50 lg:right-[-4%] lg:w-[62%] lg:opacity-100"
      >
        <NeuralScene />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/60 to-transparent lg:via-transparent lg:from-bg/90" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
            </span>
            {profile.status}
          </span>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </h1>

          <p className="mt-5 h-8 font-mono text-lg text-accent sm:text-xl" aria-label={profile.role}>
            <span className="text-muted">&gt; </span>
            {typed}
            <span className="ml-0.5 inline-block w-2 animate-pulse bg-accent">&nbsp;</span>
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I study when ML methods actually work — parameter-efficient LLM adaptation for Indic languages, learned
            heuristics for routing on Indian road networks, and vision models that survive the move from lab to field.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#research" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:-translate-y-0.5">
              View research
            </a>
            <a href={profile.resume} download className="rounded-full border border-line px-6 py-3 text-sm font-medium text-white transition-colors hover:border-accent">
              Download resume
            </a>
            <a href="#contact" className="rounded-full px-6 py-3 text-sm font-medium text-muted transition-colors hover:text-white">
              Get in touch →
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-4 gap-4 border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-semibold text-white">{s.value}</dd>
                <dd className="mt-1 text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <div className="relative hidden h-[460px] lg:block" aria-hidden>
          {[
            { label: "Multilingual NLP", sub: "LoRA · Indic LLMs", pos: "left-0 top-6", d: 0 },
            { label: "Graph ML", sub: "Learned A* · GNNs", pos: "right-0 top-1/2", d: 0.8 },
            { label: "Robust Vision", sub: "ViT · distribution shift", pos: "left-8 bottom-4", d: 1.6 },
          ].map((c) => (
            <motion.div
              key={c.label}
              className={`absolute ${c.pos} rounded-xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: [0, -10, 0] }}
              transition={{ opacity: { delay: 1 + c.d * 0.3 }, y: { duration: 5, repeat: Infinity, delay: c.d, ease: "easeInOut" } }}
            >
              <p className="text-sm font-medium text-white">{c.label}</p>
              <p className="font-mono text-[11px] text-accent2">{c.sub}</p>
            </motion.div>
          ))}
          <p className="absolute bottom-0 right-0 font-mono text-[11px] text-muted">move your cursor ↻</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Legendas que duram menos que isso nunca chegam a ser digitadas (ex.: blur→focus). */
const SETTLE_MS = 90;

/**
 * Balão de fala com efeito máquina de escrever. Um único balão persistente:
 * a largura anima via `layout` e o texto só é redigitado quando de fato muda —
 * mudanças de emoção alteram apenas a velocidade, nunca reiniciam a digitação.
 */
export function SmartBubble({ text, emotion }: { text: string; emotion: string }) {
  const reduced = useReducedMotion();
  const [displayed, setDisplayed] = useState(text);
  const [typing, setTyping] = useState(false);
  const shown = useRef(text);
  // Velocidade lida por ref: trocar a emoção no meio não reinicia o efeito.
  const slow = useRef(false);
  slow.current = emotion === "sleep" || emotion === "confused";

  useEffect(() => {
    if (text === shown.current) return;
    if (reduced) {
      shown.current = text;
      setDisplayed(text);
      return;
    }
    let i = 0;
    let tick: ReturnType<typeof setTimeout>;
    const step = () => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        setTyping(false);
        return;
      }
      tick = setTimeout(step, slow.current ? 60 : 24);
    };
    const settle = setTimeout(() => {
      shown.current = text;
      setTyping(true);
      setDisplayed("");
      step();
    }, SETTLE_MS);
    return () => {
      clearTimeout(settle);
      clearTimeout(tick);
    };
  }, [text, reduced]);

  return (
    <motion.span
      layout
      transition={{ layout: { type: "spring", stiffness: 420, damping: 34 } }}
      className="inline-flex items-center rounded-full bg-foreground px-6 py-2.5 text-center text-[15px] font-medium tracking-wide text-background shadow-2xl"
    >
      <motion.span layout="position">{displayed || " "}</motion.span>
      {typing && (
        <motion.span
          aria-hidden
          className="ml-0.5 inline-block h-[1.05em] w-[2px] bg-background/70"
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 0.7, repeat: Infinity }}
        />
      )}
    </motion.span>
  );
}

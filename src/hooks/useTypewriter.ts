"use client";

import { useState, useEffect } from "react";

const PHRASES = ["Orquestador de IA", "AI Architect", "LLM Engineer", "Full-Stack Dev"];

export function useTypewriter(): string {
  const [text, setText] = useState("");

  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const phrase = PHRASES[phraseIdx];

      if (!deleting) {
        setText(phrase.slice(0, charIdx + 1));
        charIdx++;
        if (charIdx === phrase.length) {
          deleting = true;
          timer = setTimeout(tick, 1500);
          return;
        }
      } else {
        setText(phrase.slice(0, charIdx - 1));
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
          timer = setTimeout(tick, 400);
          return;
        }
      }

      timer = setTimeout(tick, deleting ? 30 : 60);
    };

    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);

  return text;
}

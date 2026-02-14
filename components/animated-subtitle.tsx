"use client";

import { useMemo, useState, useEffect } from "react";

const LETTER_DELAY_MS = 45;
const INITIAL_DELAY_MS = 100;

export function AnimatedSubtitle({ children }: { children: string }) {
  const chars = useMemo(() => children.split(""), [children]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <p
      className="text-red-600 mb-10 max-w-xl mx-auto text-2xl"
      style={{ fontFamily: "var(--font-homemade-apple), cursive" }}
    >
      {chars.map((char, i) =>
        char === " " ? (
          <span key={i} className="inline-block">
            {"\u00A0"}
          </span>
        ) : (
          <span
            key={i}
            className={`inline-block opacity-0 ${visible ? "animate-handwritten-reveal" : ""}`}
            style={
              visible
                ? {
                    animationDelay: `${INITIAL_DELAY_MS + i * LETTER_DELAY_MS}ms`,
                    animationFillMode: "forwards",
                  }
                : undefined
            }
          >
            {char}
          </span>
        )
      )}
    </p>
  );
}

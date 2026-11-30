"use client";

import { useEffect, useState } from "react";
import { Reveal } from "../ui/Reveal";

/** The last word cycles through what transformation is meant to deliver, each in its own colour. */
const words = [
  { text: "efficiency", color: "#2563eb" },
  { text: "margin", color: "#059669" },
  { text: "accuracy", color: "#7c3aed" },
  { text: "control", color: "#0891b2" },
  { text: "capacity", color: "#f97316" },
];

export function Intro() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearTimeout(timer);
  }, [i]);

  const word = words[i];

  return (
    <section className="bg-white py-28 lg:py-44">
      <div className="container-site">
        <Reveal>
          <p className="mx-auto max-w-4xl text-center text-headline font-light text-balance text-ink">
            Transform how you operate. Gain{" "}
            {/* Screen readers get the plain sentence; the cycling word is decorative. */}
            <span className="sr-only">efficiency, margin, accuracy, control and capacity.</span>
            <span aria-hidden="true">
              <span key={word.text} className="word-swap font-normal" style={{ color: word.color }}>
                {word.text}
              </span>
              .
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

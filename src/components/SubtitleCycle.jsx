import { useEffect, useState } from "react";
import { heroCycle } from "../data/sampleTasks";

const STYLE_LABEL = {
  formal: "FORMAL",
  sarcastic: "SARCASTIC",
  humorous_tech: "HUMOROUS · TECH",
  humorous_non_tech: "HUMOROUS · EVERYDAY",
};

export default function SubtitleCycle() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | holding | erasing

  useEffect(() => {
    const full = heroCycle[index].text;
    let timeout;

    if (phase === "typing") {
      if (displayed.length < full.length) {
        timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 22);
      } else {
        timeout = setTimeout(() => setPhase("holding"), 1400);
      }
    } else if (phase === "holding") {
      timeout = setTimeout(() => setPhase("erasing"), 900);
    } else if (phase === "erasing") {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 12);
      } else {
        setIndex((i) => (i + 1) % heroCycle.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, phase, index]);

  const current = heroCycle[index];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-2 font-mono text-xs text-signal">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
        <span>{STYLE_LABEL[current.style]}</span>
      </div>
      <div className="bg-black/70 border border-white/10 rounded-md px-5 py-4 min-h-[4.5rem] flex items-center">
        <p className="font-mono text-sm sm:text-base text-paper leading-relaxed">
          {displayed}
          <span className="inline-block w-[2px] h-4 bg-signal ml-0.5 align-middle animate-pulse" />
        </p>
      </div>
    </div>
  );
}
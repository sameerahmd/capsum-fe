import { useEffect, useState } from "react";
import SubtitleCycle from "./SubtitleCycle";

function useTimecode() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setFrame((f) => f + 1), 1000 / 24);
    return () => clearInterval(id);
  }, []);

  const totalSeconds = Math.floor(frame / 24);
  const hh = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mm = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const ss = String(totalSeconds % 60).padStart(2, "0");
  const ff = String(frame % 24).padStart(2, "0");
  return `${hh}:${mm}:${ss}:${ff}`;
}

export default function CoverPage() {
  const timecode = useTimecode();

  const scrollToUpload = () => {
    document.getElementById("upload")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-10 sm:h-14 bg-black z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-14 bg-black z-10" />

      {/* timecode, top-left, like an editing suite readout */}
      <div className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 font-mono text-[11px] text-mute tracking-wider">
        REC {timecode}
      </div>

      {/* ambient frame gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-panel via-ink to-ink" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center py-24">
        <div className="font-mono text-xs text-teal tracking-[0.2em] mb-6">
          01&nbsp;&nbsp;00:00:00,000 --&gt; 00:00:04,000
        </div>

        <h1 className="font-display text-6xl sm:text-8xl font-700 tracking-tight text-paper mb-4">
          CAPSUM
        </h1>

        <p className="text-mute text-base sm:text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          Feed it any clip. It watches, understands the scene, and writes the caption
          four different ways — formal, sarcastic, tech-humor, and everyday funny —
          all grounded in what's actually on screen.
        </p>

        <SubtitleCycle />

        <button
          onClick={scrollToUpload}
          className="mt-14 inline-flex items-center gap-3 bg-signal text-ink font-display font-600 text-sm px-7 py-3.5 rounded-full hover:bg-signal/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          Caption your video now
          <span aria-hidden="true">↓</span>
        </button>
      </div>
    </section>
  );
}
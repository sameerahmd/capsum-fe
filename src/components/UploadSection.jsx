import { useRef, useState } from "react";
import { processTasks } from "../api/captionApi";
import { sampleTasksJson } from "../data/sampleTasks";
import ResultCard from "./ResultCard";

export default function UploadSection() {
  const [jsonText, setJsonText] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | error | done
  const [errorMessage, setErrorMessage] = useState("");
  const [results, setResults] = useState(null);
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setJsonText(e.target.result);
    reader.readAsText(file);
  };

  const handleRun = async () => {
    setStatus("loading");
    setErrorMessage("");
    setResults(null);

    let tasks;
    try {
      tasks = JSON.parse(jsonText);
    } catch {
      setStatus("error");
      setErrorMessage("That's not valid JSON. Check for a missing bracket or comma.");
      return;
    }

    try {
      const data = await processTasks(tasks);
      setResults(data);
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong while processing.");
    }
  };

  return (
    <section id="upload" className="min-h-screen py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-xs text-teal tracking-[0.2em] mb-3">
          02&nbsp;&nbsp;00:00:04,000 --&gt; 00:00:08,000
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-700 text-paper mb-3">
          Load your task list
        </h2>
        <p className="text-mute text-sm mb-8 leading-relaxed">
          Paste JSON in the same shape the pipeline reads, or upload a{" "}
          <code className="font-mono text-teal">tasks.json</code> file. Each task needs a{" "}
          <code className="font-mono text-teal">task_id</code>,{" "}
          <code className="font-mono text-teal">video_url</code>, and a list of{" "}
          <code className="font-mono text-teal">styles</code>.
        </p>

        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="font-mono text-xs px-4 py-2 rounded-md border border-white/15 text-paper hover:border-signal hover:text-signal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          >
            Upload tasks.json
          </button>
          <button
            onClick={() => setJsonText(sampleTasksJson)}
            className="font-mono text-xs px-4 py-2 rounded-md border border-white/15 text-mute hover:border-teal hover:text-teal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          >
            Use example clip
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>

        <textarea
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          placeholder={sampleTasksJson}
          spellCheck={false}
          rows={10}
          className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 font-mono text-xs text-paper placeholder:text-mute/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal resize-y"
        />

        <div className="flex items-center gap-4 mt-5">
          <button
            onClick={handleRun}
            disabled={status === "loading" || !jsonText.trim()}
            className="font-display font-600 text-sm px-6 py-3 rounded-full bg-signal text-ink hover:bg-signal/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            {status === "loading" ? "Generating captions…" : "Generate captions"}
          </button>
          {status === "loading" && (
            <span className="font-mono text-xs text-mute">
              Downloading clip, sampling scenes, writing four voices…
            </span>
          )}
        </div>

        {status === "error" && (
          <p className="mt-4 font-mono text-xs text-signal">{errorMessage}</p>
        )}

        {status === "done" && results && (
          <div className="mt-12 space-y-6">
            <div className="font-mono text-xs text-teal tracking-[0.2em]">
              03&nbsp;&nbsp;00:00:08,000 --&gt; 00:00:12,000
            </div>
            {results.map((result) => (
              <ResultCard key={result.task_id} result={result} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
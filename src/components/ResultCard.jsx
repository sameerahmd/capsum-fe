const STYLE_META = {
  formal: { label: "FORMAL", color: "text-paper" },
  sarcastic: { label: "SARCASTIC", color: "text-signal" },
  humorous_tech: { label: "HUMOROUS · TECH", color: "text-teal" },
  humorous_non_tech: { label: "HUMOROUS · EVERYDAY", color: "text-teal" },
};

export default function ResultCard({ result }) {
  const styles = Object.entries(result.captions || {});

  return (
    <div className="border border-white/10 rounded-lg bg-panel overflow-hidden">
      <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between">
        <span className="font-mono text-xs text-mute">TASK</span>
        <span className="font-mono text-xs text-paper">{result.task_id}</span>
      </div>
      <div className="divide-y divide-white/5">
        {styles.map(([style, caption], i) => {
          const meta = STYLE_META[style] || { label: style, color: "text-paper" };
          return (
            <div key={style} className="px-5 py-4">
              <div className="flex items-center gap-2 mb-2 font-mono text-[11px] text-mute">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className={meta.color}>{meta.label}</span>
              </div>
              <p className="text-sm text-paper leading-relaxed">
                {caption || <span className="text-mute italic">No caption returned.</span>}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
import { useEffect, useRef } from "react";

const LINE_COLORS = {
  error:   "text-red-400",
  success: "text-emerald-400 font-bold",
  sys:     "text-slate-500",
  console: "text-green-400",
};

export default function ConsoleOutput({ consoleLines }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [consoleLines]);

  // Determine the last meaningful result for the status indicator
  const lastResult = [...consoleLines].reverse().find(
    (l) => l.type === "success" || l.type === "error"
  );
  const statusBar =
    lastResult?.type === "success"
      ? "bg-emerald-500"
      : lastResult?.type === "error"
      ? "bg-red-500"
      : "bg-slate-700";

  return (
    <div className="bg-black border-t border-slate-700 shrink-0 flex flex-col
                    h-[110px] sm:h-[115px] md:h-[140px]">

      {/* Thin colored status strip — immediately visible on mobile */}
      <div className={`h-0.5 w-full transition-colors duration-300 ${statusBar}`} />

      <div className="flex items-center gap-2 px-2 sm:px-3 pt-1.5 pb-0.5">
        <span className="text-slate-400 text-[10px] sm:text-xs font-mono">Consola de salida</span>
        {lastResult && (
          <span className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-wide
                            ${lastResult.type === "success" ? "text-emerald-400" : "text-red-400"}`}>
            {lastResult.type === "success" ? "✓ correcto" : "✗ error"}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-2 sm:px-3 pb-2 text-xs sm:text-sm font-mono">
        {consoleLines.map((line, i) => (
          <div key={i} className={`${LINE_COLORS[line.type] ?? "text-slate-300"} break-words leading-snug`}>
            {line.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
import { FaPlay, FaTrashAlt } from "react-icons/fa";

export default function RunButton({
  runProgram,
  onClear,
  running = false,
  disabled,
  clearDisabled,
}) {
  return (
    <div className="flex border-t border-slate-700 bg-slate-900">
      <button
        type="button"
        onClick={onClear}
        disabled={clearDisabled}
        title="Limpiar ruta de ejecución"
        className={`px-4 sm:px-6 py-2 sm:py-2.5 md:py-3 font-semibold flex items-center justify-center gap-2
                    text-xs sm:text-sm border-r border-slate-700 transition-all
                    ${clearDisabled
                      ? "bg-slate-800 text-slate-600 cursor-not-allowed"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                    }`}
      >
        <FaTrashAlt className="text-xs" />
        <span className="hidden sm:inline">Limpiar</span>
      </button>

      <button
        type="button"
        onClick={runProgram}
        disabled={disabled}
        className={`flex-1 py-2 sm:py-2.5 md:py-3 font-bold flex items-center justify-center gap-2
                    text-xs sm:text-sm md:text-base transition-all
                    ${disabled
                      ? "bg-green-500/40 text-white/60 cursor-not-allowed"
                      : "bg-green-500 text-white hover:bg-emerald-400 hover:text-slate-950"
                    }`}
      >
        <FaPlay className="text-xs sm:text-sm" />
        {running ? "Ejecutando..." : "Ejecutar programa"}
      </button>
    </div>
  );
}

import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt2 } from "react-icons/hi";
import { FaLightbulb, FaArrowLeft, FaStar } from "react-icons/fa";
import { useState } from "react";

export default function LevelHeader({
  onMenuClick,
  onBackClick,
  title = "Nivel",
  objective = "",
  points,
  difficulty,
  hintText,
  hintFeedback,
  onRevealHint,
}) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="w-full bg-gradient-to-r from-[#0f1b2d] via-[#1a2332] to-[#0f1b2d] border-b border-slate-700/50 shadow-lg">
      <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left Side — Back & Info drawer buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {onBackClick && (
            <motion.button
              type="button"
              onClick={onBackClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl
                         bg-slate-800/80 hover:bg-slate-700
                         border border-slate-600/50 hover:border-slate-500
                         flex items-center justify-center text-slate-300 hover:text-white
                         transition-all duration-200 shadow-lg"
              aria-label="Volver al módulo"
              title="Volver al módulo"
            >
              <FaArrowLeft className="text-sm sm:text-base" />
            </motion.button>
          )}

          <motion.button
            type="button"
            onClick={onMenuClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl
                       bg-gradient-to-br from-purple-600/20 to-indigo-600/20
                       hover:from-purple-600/30 hover:to-indigo-600/30
                       border border-purple-500/30 hover:border-purple-500/50
                       flex items-center justify-center text-purple-300 hover:text-white
                       transition-all duration-200 shadow-lg"
            aria-label="Información del nivel"
            title="Conceptos e información del nivel"
          >
            <HiMenuAlt2 className="text-lg sm:text-xl" />
          </motion.button>
        </div>

        {/* Center — Level Info */}
        <div className="flex flex-col gap-1 min-w-0 flex-1 items-center text-center">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center max-w-full">
            <div
              className="inline-flex items-center gap-2 px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full
                         bg-gradient-to-r from-cyan-500/20 to-blue-500/20
                         border border-cyan-400/40 max-w-full"
            >
              <span className="text-cyan-300 font-semibold text-xs sm:text-sm leading-snug break-words">
                {title}
              </span>
            </div>

            {points != null && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold bg-amber-500/15 border border-amber-500/30 text-amber-300">
                <FaStar className="text-[9px] sm:text-[10px]" /> +{points}
              </span>
            )}

            {difficulty && (
              <span className="hidden md:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium capitalize bg-slate-800 border border-slate-600/60 text-slate-300">
                {difficulty}
              </span>
            )}
          </div>

          {objective && (
            <div className="flex items-start justify-center gap-1.5 text-[11px] sm:text-sm max-w-full px-1">
              <span className="text-slate-400 hidden sm:inline shrink-0">Objetivo:</span>
              <span className="text-yellow-400 font-semibold leading-snug line-clamp-2 sm:line-clamp-none">
                {objective}
              </span>
            </div>
          )}
        </div>

        {/* Right Side — Hint */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <motion.button
              type="button"
              onClick={() => setShowHint(!showHint)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl
                         bg-gradient-to-br from-yellow-600/20 to-amber-600/20
                         hover:from-yellow-600/30 hover:to-amber-600/30
                         border border-yellow-500/30 hover:border-yellow-500/50
                         flex items-center justify-center text-yellow-300 hover:text-yellow-200
                         transition-all duration-200 shadow-lg"
              aria-label="Ver pista"
              title="Ver pista del nivel"
            >
              <FaLightbulb className="text-base sm:text-lg" />
            </motion.button>

            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  className="absolute right-0 top-12 z-50 w-[calc(100vw-1.5rem)] max-w-xs sm:w-80
                             bg-slate-800 border border-yellow-500/30 rounded-xl p-4 shadow-2xl"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <FaLightbulb className="text-yellow-400 mt-0.5 shrink-0" />
                    <h4 className="text-yellow-300 font-semibold text-sm">Pista del nivel</h4>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {hintText ||
                      "Haz clic o arrastra los bloques desde la bandeja inferior y ordénalos en la ruta de ejecución."}
                  </p>

                  {hintFeedback && (
                    <div className="mt-3 p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 text-xs leading-relaxed">
                      {hintFeedback}
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-2">
                    {onRevealHint && (
                      <button
                        type="button"
                        onClick={onRevealHint}
                        className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-semibold transition-colors"
                      >
                        Señalar siguiente paso
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowHint(false)}
                      className="ml-auto text-xs text-slate-400 hover:text-white font-medium"
                    >
                      Cerrar
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

import { getBlockStyle } from "./blockStyles";
import { HiSpeakerWave } from "react-icons/hi2";
import {
  FaCube,
  FaReply,
  FaArrowRight,
  FaSearch,
  FaCheck,
  FaArrowUp,
  FaArrowDown,
  FaCodeBranch,
  FaSyncAlt,
  FaCogs,
} from "react-icons/fa";
import { IoClose } from "react-icons/io5";

/**
 * Icon component map — maps block.type to a react-icon.
 */
const TYPE_ICONS = {
  // Module 1: Logic
  action:    FaArrowRight,
  check:     FaSearch,
  result:    FaCheck,
  // Module 2+: Python Code
  print:     HiSpeakerWave,
  var:       FaCube,
  return:    FaReply,
  condition: FaCodeBranch,
  loop:      FaSyncAlt,
  func:      FaCogs,
};

export default function CodeBlock({
  block,
  stepNumber,
  used = false,
  onRemove,
  onMoveUp,
  onMoveDown,
  canMoveUp = false,
  canMoveDown = false,
  isRunning = false,
  isError = false,
  isHinted = false,
  className = "",
  ...rest
}) {
  const style = getBlockStyle(block.type);
  const IconComponent = TYPE_ICONS[block.type];

  let stateRing = "";
  if (isRunning) {
    stateRing = "ring-2 ring-cyan-400 bg-slate-600/90 shadow-cyan-500/20";
  } else if (isError) {
    stateRing = "ring-2 ring-red-500 bg-red-950/40";
  } else if (isHinted) {
    stateRing = "ring-2 ring-amber-400 animate-pulse bg-amber-950/30";
  }

  return (
    <div
      {...rest}
      className={`
        flex items-center gap-1.5 sm:gap-2 md:gap-3 pl-2 sm:pl-2.5 md:pl-3 pr-2 sm:pr-3 md:pr-4 py-1.5 sm:py-2
        rounded-lg border-l-4 select-none transition-all shrink-0
        ${style.border}
        ${used
          ? "bg-slate-700/40 opacity-40 cursor-not-allowed"
          : "bg-slate-700 hover:bg-slate-600 hover:scale-[1.01] cursor-grab active:cursor-grabbing shadow-md"
        }
        ${stateRing}
        ${className}
      `}
    >
      {/* Step badge (path mode only) */}
      {stepNumber != null && (
        <div
          className={`w-5 h-5 rounded-full flex items-center justify-center
                      text-[10px] font-bold shrink-0 ${style.step}`}
        >
          {stepNumber}
        </div>
      )}

      {/* Icon */}
      <span
        className={`text-base sm:text-lg w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center
                    rounded-md shrink-0 ${style.iconBg}`}
      >
        {IconComponent && <IconComponent />}
      </span>

      {/* Label + code/subtitle */}
      <div className="flex flex-col min-w-0 flex-1">
        <span
          className={`text-xs sm:text-sm font-medium text-white leading-snug ${
            stepNumber != null ? "whitespace-normal break-words" : "line-clamp-2 sm:truncate"
          } ${used ? "line-through" : ""}`}
        >
          {block.label}
        </span>
        <span
          className={`text-[10px] sm:text-xs font-mono leading-snug ${
            stepNumber != null ? "whitespace-normal break-words" : "truncate"
          } ${style.subText}`}
        >
          {block.sub}
        </span>
      </div>

      {/* Reorder + Remove controls (path mode only) */}
      {(onMoveUp || onMoveDown || onRemove) && (
        <div className="ml-auto flex items-center gap-0.5 shrink-0">
          {onMoveUp && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onMoveUp(); }}
              disabled={!canMoveUp}
              aria-label="Subir bloque"
              title="Subir paso"
              className={`p-1.5 rounded transition-colors ${
                canMoveUp
                  ? "text-slate-400 hover:text-cyan-300 hover:bg-slate-800/70"
                  : "text-slate-600 cursor-not-allowed opacity-40"
              }`}
            >
              <FaArrowUp className="text-[11px]" />
            </button>
          )}
          {onMoveDown && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onMoveDown(); }}
              disabled={!canMoveDown}
              aria-label="Bajar bloque"
              title="Bajar paso"
              className={`p-1.5 rounded transition-colors ${
                canMoveDown
                  ? "text-slate-400 hover:text-cyan-300 hover:bg-slate-800/70"
                  : "text-slate-600 cursor-not-allowed opacity-40"
              }`}
            >
              <FaArrowDown className="text-[11px]" />
            </button>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onRemove(); }}
              aria-label="Quitar bloque"
              title="Quitar bloque"
              className="text-slate-400 hover:text-red-400 hover:bg-slate-800/70 rounded transition-colors p-1.5"
            >
              <IoClose className="text-sm sm:text-base" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

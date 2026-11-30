import { useEffect } from "react";
import { AnimatePresence, motion as M } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import congratulationsGif from "../assets/animations/CONGRATULATIONSanimation.gif";
import errorGif from "../assets/animations/ERRORanimation.gif";

const animationMap = {
  success: {
    src: congratulationsGif,
    title: "¡Perfecto!",
    caption: "Has acertado el paso correctamente.",
    accent: "text-emerald-400",
    border: "border-emerald-500/30",
    glow: "shadow-emerald-500/20",
    icon: FaCheckCircle,
    iconColor: "text-emerald-400",
    bar: "bg-emerald-500",
    duration: 2200,
  },
  error: {
    src: errorGif,
    title: "¡Error detectado!",
    caption: "Revisa tu elección y vuelve a intentarlo.",
    accent: "text-red-400",
    border: "border-red-500/30",
    glow: "shadow-red-500/20",
    icon: FaTimesCircle,
    iconColor: "text-red-400",
    bar: "bg-red-500",
    duration: 1800,
  },
};

export default function ShowAnimations({ status, onClose }) {
  useEffect(() => {
    if (!status) return;
    const { duration } = animationMap[status] ?? animationMap.error;
    const timer = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(timer);
  }, [status, onClose]);

  const animation = status ? (animationMap[status] ?? animationMap.error) : null;
  const Icon = animation?.icon;

  return (
    <AnimatePresence>
      {status && (
        <M.div
          key="overlay"
          onClick={() => onClose?.()}
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/85 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <M.div
            key="card"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 32, opacity: 0, scale: 0.93 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-full max-w-sm sm:max-w-md rounded-[28px] sm:rounded-[32px]
                        border ${animation.border} bg-slate-900/98
                        shadow-2xl ${animation.glow} overflow-hidden`}
          >
            {/* Auto-close progress bar */}
            <M.div
              className={`absolute top-0 left-0 h-1 ${animation.bar} opacity-70`}
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: animation.duration / 1000, ease: "linear" }}
            />

            {/* Close button */}
            <button
              onClick={() => onClose?.()}
              className="absolute right-3 top-3 sm:right-4 sm:top-4 inline-flex h-9 w-9 sm:h-10 sm:w-10
                         items-center justify-center rounded-full border border-slate-700
                         bg-slate-900 text-slate-300 transition hover:border-slate-500 hover:text-white z-10"
              aria-label="Cerrar animación"
            >
              <IoClose className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div className="flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-5 pt-5 sm:pt-6 text-center">
              {/* Icon + title */}
              <div className="flex items-center gap-2">
                {Icon && <Icon className={`text-xl sm:text-2xl ${animation.iconColor}`} />}
                <span className={`text-sm sm:text-base uppercase tracking-[0.25em] font-bold ${animation.accent}`}>
                  {animation.title}
                </span>
              </div>

              {/* GIF */}
              <div className={`w-full overflow-hidden rounded-2xl sm:rounded-[20px] border ${animation.border} bg-slate-950`}>
                <img
                  src={animation.src}
                  alt={animation.title}
                  className="h-52 sm:h-64 w-full object-cover"
                />
              </div>

              {/* Caption */}
              <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-slate-300 pb-1">
                {animation.caption}
              </p>

              {/* Tap-to-dismiss hint — mobile only */}
              <p className="sm:hidden text-[10px] text-slate-600">
                Toca en cualquier lugar para cerrar
              </p>
            </div>
          </M.div>
        </M.div>
      )}
    </AnimatePresence>
  );
}

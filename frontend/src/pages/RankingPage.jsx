import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaTrophy, FaStar, FaMedal, FaGlobe,
  FaChevronDown, FaChevronUp,
} from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { HiSparkles } from "react-icons/hi";
import DotGridBackground from "../components/DotGridBackground";
import Header from "../components/Header";
import { getLeaderboard } from "../services/progressService";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: "easeOut" },
  }),
};

const rowVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.04, duration: 0.35, ease: "easeOut" },
  }),
};

const formatDate = (value) => {
  if (!value) return "Nunca";
  return new Date(value).toLocaleDateString("es-ES", {
    day: "numeric", month: "short", year: "numeric",
  });
};

const getInitials = (name) => {
  if (!name) return "EX";
  const words = name.trim().split(" ");
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};

const MEDALS = [
  { icon: FaTrophy, color: "text-yellow-400", bg: "from-yellow-500/25 to-amber-500/10",  border: "border-yellow-500/40",  label: "Oro"    },
  { icon: FaMedal,  color: "text-slate-300",  bg: "from-slate-400/15 to-slate-500/5",    border: "border-slate-400/30",   label: "Plata"  },
  { icon: FaMedal,  color: "text-amber-600",  bg: "from-amber-700/20 to-amber-800/5",    border: "border-amber-700/30",   label: "Bronce" },
];

const getRankStyle = (index) => {
  if (index === 0) return "text-yellow-400 font-black text-lg";
  if (index === 1) return "text-slate-300 font-black text-lg";
  if (index === 2) return "text-amber-600 font-black text-lg";
  return "text-slate-500 font-semibold text-sm";
};

function SkeletonRow() {
  return (
    <div className="px-4 sm:px-5 py-4 flex items-center gap-4 animate-pulse">
      <div className="w-8 h-5 rounded bg-slate-700" />
      <div className="w-10 h-10 rounded-xl bg-slate-700 shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 w-32 rounded bg-slate-700" />
        <div className="h-2.5 w-20 rounded bg-slate-700/60" />
      </div>
      <div className="h-4 w-14 rounded bg-slate-700" />
      <div className="h-4 w-10 rounded bg-slate-700" />
      <div className="h-4 w-10 rounded bg-slate-700" />
      <div className="h-3 w-20 rounded bg-slate-700/60" />
    </div>
  );
}

function MobileCard({ player, index }) {
  const [expanded, setExpanded] = useState(false);
  const medal = MEDALS[index];

  return (
    <motion.div
      custom={index}
      variants={rowVariants}
      initial="hidden"
      animate="visible"
      className={`mx-3 my-1.5 rounded-2xl border overflow-hidden ${
        medal
          ? `bg-gradient-to-r ${medal.bg} ${medal.border}`
          : "bg-slate-800/60 border-slate-700/60"
      }`}
    >
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
      >
        <span className={`w-7 shrink-0 text-center ${getRankStyle(index)}`}>
          {medal
            ? <medal.icon className={`inline-block ${medal.color} text-base`} />
            : `#${index + 1}`
          }
        </span>

        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
                         font-bold text-sm text-white shadow-lg ${
          index === 0 ? "bg-gradient-to-br from-yellow-400 to-amber-500"
          : index === 1 ? "bg-gradient-to-br from-slate-300 to-slate-400 text-slate-800"
          : index === 2 ? "bg-gradient-to-br from-amber-600 to-amber-700"
          : "bg-gradient-to-br from-purple-500 to-indigo-600"
        }`}>
          {getInitials(player.username)}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">{player.username}</p>
          {player.country && player.country !== "-" && (
            <p className="text-xs text-slate-400 flex items-center gap-1 truncate">
              <FaGlobe className="text-[9px] shrink-0" />{player.country}
            </p>
          )}
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <span className="text-base font-bold text-cyan-300">{player.totalScore}</span>
          <span className="text-slate-500">
            {expanded
              ? <FaChevronUp className="text-xs" />
              : <FaChevronDown className="text-xs" />
            }
          </span>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-3 gap-2 px-4 pb-4">
              <div className="rounded-xl bg-slate-900/60 border border-slate-700/50 px-3 py-2.5 text-center">
                <p className="text-[9px] uppercase tracking-wider text-slate-500 mb-1">Puntos</p>
                <p className="text-sm font-bold text-cyan-300">{player.totalScore}</p>
              </div>
              <div className="rounded-xl bg-slate-900/60 border border-slate-700/50 px-3 py-2.5 text-center">
                <p className="text-[9px] uppercase tracking-wider text-slate-500 mb-1">Niveles</p>
                <p className="text-sm font-bold text-white">{player.completedLevels}</p>
              </div>
              <div className="rounded-xl bg-slate-900/60 border border-slate-700/50 px-3 py-2.5 text-center">
                <p className="text-[9px] uppercase tracking-wider text-slate-500 mb-1">Estrellas</p>
                <p className="text-sm font-bold text-amber-300 flex items-center justify-center gap-1">
                  <FaStar className="text-xs" />{player.totalStars}
                </p>
              </div>
              <div className="col-span-3 rounded-xl bg-slate-900/60 border border-slate-700/50 px-3 py-2 text-center">
                <p className="text-[9px] uppercase tracking-wider text-slate-500 mb-0.5">Ultima actividad</p>
                <p className="text-xs text-slate-300">{formatDate(player.lastActivity)}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function RankingPage() {
  const navigate = useNavigate();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getLeaderboard(20)
      .then(setLeaderboard)
      .catch((err) => {
        console.error("Error loading ranking:", err);
        setError("No se pudo cargar el ranking. Intenta nuevamente mas tarde.");
      })
      .finally(() => setLoading(false));
  }, []);

  const bestScore    = leaderboard[0]?.totalScore ?? 0;
  const totalPlayers = leaderboard.length;
  const averageStars = totalPlayers
    ? Math.round(leaderboard.reduce((s, u) => s + u.totalStars, 0) / totalPlayers)
    : 0;

  return (
    <DotGridBackground>
      <div className="min-h-screen text-white relative">
        <Header />

        <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-8">
            <div className="space-y-3">
              <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
                <span className="inline-flex items-center gap-2 bg-purple-900/30 border border-purple-700/40 rounded-full px-4 py-2 text-purple-300 text-sm font-semibold">
                  <FaTrophy className="text-yellow-300" />
                  Ranking Global
                </span>
              </motion.div>
              <motion.div initial="hidden" animate="visible" variants={fadeInUp} custom={1}>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
                  Tabla de lideres de Code-Explorers
                </h1>
                <p className="max-w-2xl text-slate-400 text-xs sm:text-base mt-1">
                  Consulta los puntajes, niveles completados y progreso de los usuarios registrados.
                  El ranking se actualiza con los mejores resultados guardados en Firestore.
                </p>
              </motion.div>
            </div>

            <motion.button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 self-start rounded-2xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-purple-500/50 hover:bg-slate-800"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <IoArrowBack className="text-lg" />
              Volver
            </motion.button>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr] mb-8">

            <motion.div
              initial="hidden" animate="visible" variants={fadeInUp} custom={2}
              className="bg-slate-800/80 border border-slate-700 rounded-3xl p-4 sm:p-6 shadow-lg"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
                <div>
                  <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-slate-400 font-semibold">Resumen del ranking</p>
                  <h2 className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold">Mejores exploradores</h2>
                </div>
                <div className="inline-flex items-center gap-1.5 justify-center rounded-3xl bg-purple-600/15 px-3 py-2 sm:px-4 sm:py-3 text-purple-300 text-xs sm:text-sm font-semibold self-start sm:self-auto">
                  <HiSparkles className="text-purple-400" />
                  En vivo desde Firestore
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {[
                  { label: "Usuarios",        value: totalPlayers,  color: "text-white"     },
                  { label: "Mejor puntaje",   value: bestScore,     color: "text-cyan-300"  },
                  { label: "Prom. estrellas", value: averageStars,  color: "text-amber-300" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="rounded-2xl sm:rounded-3xl border border-slate-700 bg-slate-950/40 p-3 sm:p-4">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                    <p className={`mt-1 sm:mt-3 text-2xl sm:text-3xl font-semibold ${color}`}>
                      {loading ? "..." : value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden" animate="visible" variants={fadeInUp} custom={3}
              className="rounded-3xl border border-slate-700 bg-slate-800/80 p-4 sm:p-6 shadow-lg"
            >
              <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-slate-400 font-semibold mb-3 sm:mb-4">
                Mejores posiciones
              </p>
              <div className="grid gap-2.5">
                {loading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="rounded-2xl border border-slate-700 bg-slate-950/40 p-4 animate-pulse">
                      <div className="h-4 w-40 rounded bg-slate-700" />
                    </div>
                  ))
                ) : leaderboard.length === 0 ? (
                  <div className="rounded-3xl border border-slate-700 bg-slate-950/40 p-6 text-center text-slate-400">
                    No hay datos disponibles todavia.
                  </div>
                ) : (
                  leaderboard.slice(0, 3).map((player, index) => {
                    const m = MEDALS[index];
                    return (
                      <motion.div
                        key={player.uid}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + 0.3, duration: 0.4 }}
                        className={`flex items-center gap-3 sm:gap-4 rounded-2xl border p-3 sm:p-4 bg-gradient-to-r ${m.bg} ${m.border}`}
                      >
                        <m.icon className={`text-xl sm:text-2xl ${m.color} shrink-0`} />
                        <div className={`flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl font-bold text-sm text-white shadow-md ${
                          index === 0 ? "bg-gradient-to-br from-yellow-400 to-amber-500"
                          : index === 1 ? "bg-gradient-to-br from-slate-300 to-slate-400 text-slate-800"
                          : "bg-gradient-to-br from-amber-600 to-amber-700"
                        }`}>
                          {getInitials(player.username)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-slate-400 uppercase tracking-[0.14em]">{m.label}</p>
                          <p className="truncate text-sm sm:text-base font-semibold text-white">{player.username}</p>
                          <p className="text-slate-400 text-xs flex items-center gap-1 flex-wrap">
                            {player.country && player.country !== "-" && (
                              <><FaGlobe className="text-[9px]" />{player.country} &middot; </>
                            )}
                            {player.completedLevels} niv. &middot; <FaStar className="text-amber-400 text-[9px]" /> {player.totalStars}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-lg sm:text-2xl font-bold text-cyan-300">{player.totalScore}</p>
                          <p className="text-[10px] text-slate-500">{formatDate(player.lastActivity)}</p>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial="hidden" animate="visible" variants={fadeInUp} custom={4}
            className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-800/90"
          >
            <div className="hidden sm:grid grid-cols-[56px_32px_2fr_150px_130px_120px_170px] gap-4 px-6 py-4
                            text-xs uppercase tracking-[0.22em] text-slate-500 font-semibold bg-slate-900/80">
              <span>Avatar</span>
              <span>#</span>
              <span>Usuario</span>
              <span>Puntos</span>
              <span>Completados</span>
              <span>Estrellas</span>
              <span>Ultima actividad</span>
            </div>

            <div className="divide-y divide-slate-700/60">
              {loading ? (
                <>
                  <div className="hidden sm:block">
                    {Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
                  </div>
                  <div className="sm:hidden p-4 space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="h-16 rounded-2xl bg-slate-700/40 animate-pulse" />
                    ))}
                  </div>
                </>
              ) : error ? (
                <div className="p-8 text-center text-red-400">{error}</div>
              ) : leaderboard.length === 0 ? (
                <div className="p-8 text-center text-slate-400">Aun no hay jugadores en la tabla.</div>
              ) : (
                leaderboard.map((player, index) => {
                  const medal = MEDALS[index];
                  return (
                    <div key={player.uid}>
                      <motion.div
                        custom={index}
                        variants={rowVariants}
                        initial="hidden"
                        animate="visible"
                        className={`hidden sm:grid grid-cols-[56px_32px_2fr_150px_130px_120px_170px] gap-4
                                    px-5 py-3.5 items-center transition-colors hover:bg-slate-700/30 ${
                          index < 3 && medal ? `bg-gradient-to-r ${medal.bg}` : ""
                        }`}
                      >
                        <div className={`flex h-11 w-11 items-center justify-center rounded-xl font-bold text-sm text-white shadow ${
                          index === 0 ? "bg-gradient-to-br from-yellow-400 to-amber-500"
                          : index === 1 ? "bg-gradient-to-br from-slate-300 to-slate-400 text-slate-800"
                          : index === 2 ? "bg-gradient-to-br from-amber-600 to-amber-700"
                          : "bg-gradient-to-br from-purple-500 to-indigo-600"
                        }`}>
                          {getInitials(player.username)}
                        </div>

                        <div className={getRankStyle(index)}>
                          {medal ? <medal.icon className={medal.color} /> : index + 1}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-white truncate">{player.username}</p>
                          {player.country && player.country !== "-" && (
                            <p className="text-xs text-slate-500 flex items-center gap-1">
                              <FaGlobe className="text-[9px]" />{player.country}
                            </p>
                          )}
                        </div>

                        <div className="text-slate-100 font-semibold">{player.totalScore}</div>
                        <div className="text-slate-100 font-semibold">{player.completedLevels}</div>
                        <div className="text-amber-300 font-semibold flex items-center gap-1">
                          <FaStar className="text-xs" />{player.totalStars}
                        </div>
                        <div className="text-slate-400 text-xs">{formatDate(player.lastActivity)}</div>
                      </motion.div>

                      <div className="sm:hidden">
                        <MobileCard player={player} index={index} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {!loading && leaderboard.length > 0 && (
              <div className="px-5 py-3 bg-slate-900/60 border-t border-slate-700/60 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  {leaderboard.length} explorador{leaderboard.length !== 1 ? "es" : ""} registrados
                </span>
                <span className="text-xs text-slate-600">Top 20 &middot; Ordenado por puntaje</span>
              </div>
            )}
          </motion.div>

        </main>
      </div>
    </DotGridBackground>
  );
}

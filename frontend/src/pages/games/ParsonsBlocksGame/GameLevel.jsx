import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import Swal from "sweetalert2";
import LevelHeader from "./LevelHeader";
import LevelInfoDrawer from "./LevelInfoDrawer";
import ExecutionPath from "./ExecutionPath";
import BlockTray from "./BlockTray";
import AvatarZone from "./AvatarZone";
import ConsoleOutput from "./ConsoleOutput";
import RunButton from "./RunButton";
import InstructionsModal from "./InstructionsModal";
import ShowAnimations from "../../../components/ShowAnimations";
import { getLevelById } from "../../../services/levelService";
import { saveProgress } from "../../../services/progressService";
import { auth } from "../../../firebase/firebaseConfig";
import {
  shuffleBlocks,
  validateParsonsSolution,
  computeNextHint,
} from "./parsonsUtils";

const DEFAULT_LEVEL_ID = "sec1_stg1_lvl1";
const INITIAL_CONSOLE = [
  { type: "sys", text: "// Haz clic o arrastra bloques a la ruta y ejecuta tu programa..." },
];

export default function GameLevel() {
  const { levelId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const currentLevelId = levelId || DEFAULT_LEVEL_ID;

  // ── Level data ────────────────────────────────────────────
  const [levelData, setLevelData] = useState(null);
  const [shuffledBlocks, setShuffledBlocks] = useState([]);
  const [loadingLevel, setLoadingLevel] = useState(true);
  const [loadError, setLoadError] = useState(null);

  // ── Game state ────────────────────────────────────────────
  const [pathBlocks, setPathBlocks] = useState([]);
  const [consoleLines, setConsoleLines] = useState(INITIAL_CONSOLE);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [runningIndex, setRunningIndex] = useState(null);
  const [errorStepIndex, setErrorStepIndex] = useState(null);
  const [hintBlockId, setHintBlockId] = useState(null);
  const [hintFeedback, setHintFeedback] = useState(null);
  const [lives, setLives] = useState(3);
  const [completed, setCompleted] = useState(false);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [animationStatus, setAnimationStatus] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dragSource = useRef(null);

  // ── Load level ────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;
    setLoadingLevel(true);
    setLoadError(null);

    getLevelById(currentLevelId)
      .then((data) => {
        if (cancelled) return;
        if (!data) {
          setLoadError("Nivel no encontrado");
        } else {
          setLevelData(data);
          setShuffledBlocks(shuffleBlocks(data.blocks || []));
          setLives(data.maxLives || 3);
        }
        setLoadingLevel(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Error loading level:", err);
        setLoadError("Error al cargar el nivel");
        setLoadingLevel(false);
      });

    // Reset game state when level changes
    setPathBlocks([]);
    setStep(0);
    setRunningIndex(null);
    setErrorStepIndex(null);
    setHintBlockId(null);
    setHintFeedback(null);
    setCompleted(false);
    setSelectedBlock(null);
    setConsoleLines(INITIAL_CONSOLE);

    return () => {
      cancelled = true;
    };
  }, [currentLevelId]);

  // ── Derived values ────────────────────────────────────────
  const solution = levelData?.solution || [];
  const flexibleRanges = levelData?.flexibleRanges || [];
  const maxLives = levelData?.maxLives || 3;
  const activeSectionId = searchParams.get("sectionId") || levelData?.sectionId || "";

  // ── Selection & Drag handlers ─────────────────────────────
  const clearVisualFeedback = () => {
    setErrorStepIndex(null);
    setHintBlockId(null);
    setHintFeedback(null);
  };

  const clearBlockSelection = () => {
    dragSource.current = null;
    setDragOverIndex(null);
    setSelectedBlock(null);
  };

  const onTrayDragStart = (block) => {
    if (running || completed) return;
    dragSource.current = { origin: "tray", block };
    setSelectedBlock(block);
  };

  const onTraySelectOrAdd = (block) => {
    if (running || completed) return;
    if (pathBlocks.some((b) => b.id === block.id)) return;
    clearVisualFeedback();
    setPathBlocks((prev) => [...prev, block]);
    clearBlockSelection();
  };

  const onPathDragStart = (block, index) => {
    if (running || completed) return;
    dragSource.current = { origin: "path", block, index };
    setSelectedBlock(block);
  };

  const onDropToPath = (dropIndex) => {
    if (!dragSource.current || completed || running) return;
    const { origin, block, index: fromIndex } = dragSource.current;

    clearVisualFeedback();

    if (origin === "tray") {
      if (pathBlocks.some((b) => b.id === block.id)) {
        clearBlockSelection();
        return;
      }
      const updated = [...pathBlocks];
      updated.splice(dropIndex, 0, block);
      setPathBlocks(updated);
    } else if (origin === "path") {
      if (fromIndex === dropIndex) {
        clearBlockSelection();
        return;
      }
      const updated = [...pathBlocks];
      updated.splice(fromIndex, 1);
      const target = dropIndex > fromIndex ? dropIndex - 1 : dropIndex;
      updated.splice(target, 0, block);
      setPathBlocks(updated);
    }

    clearBlockSelection();
  };

  const movePathBlock = (fromIndex, direction) => {
    if (running || completed) return;
    const toIndex = fromIndex + direction;
    if (toIndex < 0 || toIndex >= pathBlocks.length) return;
    clearVisualFeedback();
    const updated = [...pathBlocks];
    [updated[fromIndex], updated[toIndex]] = [updated[toIndex], updated[fromIndex]];
    setPathBlocks(updated);
  };

  const removeBlock = (id) => {
    if (completed || running) return;
    clearVisualFeedback();
    setPathBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  // ── Clear & Reset ─────────────────────────────────────────
  const clearPath = () => {
    if (running || completed || pathBlocks.length === 0) return;
    setPathBlocks([]);
    setStep(0);
    setRunningIndex(null);
    clearVisualFeedback();
    clearBlockSelection();
    setConsoleLines(INITIAL_CONSOLE);
  };

  const resetGame = () => {
    setPathBlocks([]);
    setStep(0);
    setRunningIndex(null);
    clearVisualFeedback();
    setLives(maxLives);
    setCompleted(false);
    setShuffledBlocks(shuffleBlocks(levelData?.blocks || []));
    setConsoleLines(INITIAL_CONSOLE);
  };

  // ── Hints ─────────────────────────────────────────────────
  const handleRevealHint = () => {
    if (running || completed) return;
    clearVisualFeedback();
    const hint = computeNextHint(pathBlocks, solution, flexibleRanges);
    setHintFeedback(hint.message);

    if (hint.type === "path_error") {
      setErrorStepIndex(hint.pathIndex);
    } else if (hint.type === "tray_next") {
      setHintBlockId(hint.blockId);
    }
  };

  // ── Navigation ────────────────────────────────────────────
  const goBackToModule = () => {
    navigate(activeSectionId ? `/game-modes/${activeSectionId}` : "/game-modes");
  };

  const goToNextLevel = () => {
    if (levelData?.nextLevelId) {
      const query = activeSectionId ? `?sectionId=${activeSectionId}` : "";
      navigate(`/ParsonsBlocks/${levelData.nextLevelId}${query}`);
    } else {
      goBackToModule();
    }
  };

  // ── Run program ───────────────────────────────────────────
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const runProgram = async () => {
    if (running || pathBlocks.length === 0 || completed) return;

    setRunning(true);
    clearVisualFeedback();
    setConsoleLines([]);

    const validation = validateParsonsSolution(pathBlocks, solution, flexibleRanges);
    const stopIndex = validation.isCorrect
      ? pathBlocks.length - 1
      : (validation.firstErrorIndex ?? pathBlocks.length - 1);

    // Step-by-step execution animation up to first failing step
    for (let i = 0; i <= stopIndex; i++) {
      const block = pathBlocks[i];
      setRunningIndex(i);
      setStep(i + 1);

      // Si este bloque es el punto de fallo, no simular salida exitosa falsa
      if (!validation.isCorrect && i === validation.firstErrorIndex) {
        if (validation.reason === "distractor") {
          const reason =
            block.distractorReason || "Este bloque no corresponde a la solución del algoritmo.";
          setConsoleLines((prev) => [
            ...prev,
            { type: "error", text: `✗ Paso ${i + 1} (${block.label}): ${reason}` },
          ]);
        } else {
          setConsoleLines((prev) => [
            ...prev,
            {
              type: "error",
              text: `✗ Paso ${i + 1} (${block.label}): Orden lógico inválido en esta posición.`,
            },
          ]);
        }
        await sleep(450);
        break;
      }

      if (block.type === "print") {
        setConsoleLines((prev) => [...prev, { type: "console", text: `>>> ${block.text}` }]);
      } else {
        setConsoleLines((prev) => [...prev, { type: "sys", text: `// ${block.text}` }]);
      }

      await sleep(450);
    }

    setRunningIndex(null);
    setRunning(false);

    if (validation.isCorrect) {
      setCompleted(true);
      setAnimationStatus("success");
      setConsoleLines((prev) => [
        ...prev,
        { type: "success", text: `✓ ${levelData.successMessage || "¡Correcto!"}` },
      ]);

      if (auth.currentUser) {
        try {
          await saveProgress(auth.currentUser.uid, currentLevelId, {
            completed: true,
            livesLeft: lives,
            points: levelData.points || 100,
          });
        } catch (err) {
          console.error("Error saving progress:", err);
        }
      }

      await sleep(1100);

      const hasNext = !!levelData.nextLevelId;
      const result = await Swal.fire({
        title: "¡Nivel completado!",
        text: levelData.successMessage || "Has ordenado los bloques correctamente.",
        icon: "success",
        showCancelButton: hasNext,
        confirmButtonText: hasNext ? "Siguiente nivel" : "¡Genial!",
        cancelButtonText: "Quedarse aquí",
        background: "#1e293b",
        color: "#f1f5f9",
        confirmButtonColor: "#22c55e",
        cancelButtonColor: "#475569",
      });

      if (result.isConfirmed && hasNext) {
        goToNextLevel();
      }
    } else {
      if (validation.firstErrorIndex != null) {
        setErrorStepIndex(validation.firstErrorIndex);
      }
      setAnimationStatus("error");
      const newLives = Math.max(0, lives - 1);
      setLives(newLives);

      if (validation.reason === "incomplete") {
        setConsoleLines((prev) => [
          ...prev,
          {
            type: "error",
            text: `✗ Faltan ${validation.missingCount} bloque(s) para completar el algoritmo (${newLives} vidas restantes).`,
          },
        ]);
      } else {
        setConsoleLines((prev) => [
          ...prev,
          {
            type: "error",
            text: `✗ Revisa el paso resaltado en rojo (${newLives} vidas restantes).`,
          },
        ]);
      }

      if (newLives <= 0) {
        await Swal.fire({
          title: "¡Sin vidas!",
          text: "No te preocupes, los bloques se mezclarán y podrás intentarlo de nuevo.",
          icon: "error",
          confirmButtonText: "Reiniciar",
          background: "#1e293b",
          color: "#f1f5f9",
          confirmButtonColor: "#ef4444",
        });
        resetGame();
      }
    }
  };

  // ── Loading / Error states ────────────────────────────────
  if (loadingLevel) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400 text-sm">Cargando nivel...</p>
        </div>
      </div>
    );
  }

  if (loadError || !levelData) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center space-y-4">
          <p className="text-red-400 text-lg font-semibold">{loadError || "Nivel no encontrado"}</p>
          <button
            onClick={goBackToModule}
            className="px-6 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium transition-colors"
          >
            Volver a los módulos
          </button>
        </div>
      </div>
    );
  }

  // ── Drawer info ───────────────────────────────────────────
  const drawerInfo = {
    title: levelData.title,
    difficulty: levelData.difficulty,
    topic: levelData.info?.topic || levelData.stageId,
    concepts: levelData.info?.concepts || [],
    introduction: levelData.info?.introduction || levelData.objective,
    tip: levelData.info?.tip || null,
    sectionId: activeSectionId,
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="h-[100dvh] flex flex-col bg-slate-900 text-white overflow-hidden">
      <InstructionsModal />

      <LevelInfoDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        info={drawerInfo}
      />

      <ShowAnimations
        status={animationStatus}
        onClose={() => setAnimationStatus(null)}
      />

      <LevelHeader
        onMenuClick={() => setDrawerOpen(true)}
        onBackClick={goBackToModule}
        title={levelData.title}
        objective={levelData.objective}
        points={levelData.points}
        difficulty={levelData.difficulty}
        hintText={levelData.info?.tip}
        hintFeedback={hintFeedback}
        onRevealHint={handleRevealHint}
      />

      {/* Main area - Responsive layout */}
      <div className="flex flex-col md:grid md:grid-cols-[1fr_200px] lg:grid-cols-[1fr_280px] flex-1 min-h-0 overflow-hidden">
        <ExecutionPath
          pathBlocks={pathBlocks}
          removeBlock={removeBlock}
          onMoveBlock={movePathBlock}
          onPathDragStart={onPathDragStart}
          onDropToPath={onDropToPath}
          dragOverIndex={dragOverIndex}
          setDragOverIndex={setDragOverIndex}
          selectedBlockId={selectedBlock?.id}
          runningIndex={runningIndex}
          errorStepIndex={errorStepIndex}
          disabled={running || completed}
        />

        <AvatarZone
          step={step}
          total={pathBlocks.length}
          lives={lives}
          maxLives={maxLives}
        />
      </div>

      <ConsoleOutput consoleLines={consoleLines} />

      <RunButton
        runProgram={runProgram}
        onClear={clearPath}
        running={running}
        disabled={running || completed || pathBlocks.length === 0}
        clearDisabled={running || completed || pathBlocks.length === 0}
      />

      <BlockTray
        blocks={shuffledBlocks}
        onTrayDragStart={onTrayDragStart}
        onTrayQuickAdd={onTraySelectOrAdd}
        setDragOverIndex={setDragOverIndex}
        pathBlocks={pathBlocks}
        selectedBlockId={selectedBlock?.id}
        hintBlockId={hintBlockId}
        disabled={running || completed}
      />
    </div>
  );
}

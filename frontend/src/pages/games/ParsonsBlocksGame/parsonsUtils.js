/**
 * Baraja una lista de bloques usando Fisher–Yates asegurando que,
 * cuando haya más de un bloque, el resultado no sea idéntico al orden original.
 */
export function shuffleBlocks(blocks = []) {
  if (blocks.length <= 1) return [...blocks];

  const copy = [...blocks];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  const isSameOrder = copy.every((b, idx) => b.id === blocks[idx].id);
  if (isSameOrder) {
    [copy[0], copy[copy.length - 1]] = [copy[copy.length - 1], copy[0]];
  }

  return copy;
}

function getRangeAtIndex(index, flexibleRanges = []) {
  return flexibleRanges.find((r) => index >= r.start && index <= r.end) || null;
}

/**
 * Valida la secuencia colocada por el usuario soportando rangos flexibles
 * (bloques independientes que pueden ir en cualquier orden entre sí)
 * y entregando diagnóstico preciso para retroalimentación.
 */
export function validateParsonsSolution(pathBlocks = [], solution = [], flexibleRanges = []) {
  const ids = pathBlocks.map((b) => b.id);
  const distractorIndex = pathBlocks.findIndex((b) => b.distractor);

  if (distractorIndex !== -1) {
    return {
      isCorrect: false,
      reason: "distractor",
      firstErrorIndex: distractorIndex,
      distractorBlock: pathBlocks[distractorIndex],
    };
  }

  let firstErrorIndex = -1;

  for (let i = 0; i < Math.min(ids.length, solution.length); i++) {
    const range = getRangeAtIndex(i, flexibleRanges);
    if (range) {
      const expectedSlice = solution.slice(range.start, range.end + 1);
      const actualSliceEnd = Math.min(ids.length, range.end + 1);
      const actualSlice = ids.slice(range.start, actualSliceEnd);

      // Cada bloque dentro del rango actual debe pertenecer al conjunto esperado
      for (let k = range.start; k < actualSliceEnd; k++) {
        const countExpected = expectedSlice.filter((x) => x === ids[k]).length;
        const countActualUpToK = ids.slice(range.start, k + 1).filter((x) => x === ids[k]).length;
        if (countExpected === 0 || countActualUpToK > countExpected) {
          firstErrorIndex = k;
          break;
        }
      }

      if (firstErrorIndex !== -1) break;

      // Si ya cubrió todo el rango, verificar que coincidan exactamente como multiconjunto
      if (ids.length > range.end) {
        const sortedActual = [...actualSlice].sort();
        const sortedExpected = [...expectedSlice].sort();
        if (sortedActual.some((val, idx) => val !== sortedExpected[idx])) {
          firstErrorIndex = i;
          break;
        }
      }
      i = range.end;
    } else if (ids[i] !== solution[i]) {
      firstErrorIndex = i;
      break;
    }
  }

  if (firstErrorIndex !== -1) {
    return {
      isCorrect: false,
      reason: "order",
      firstErrorIndex,
    };
  }

  if (ids.length < solution.length) {
    return {
      isCorrect: false,
      reason: "incomplete",
      missingCount: solution.length - ids.length,
    };
  }

  if (ids.length > solution.length) {
    return {
      isCorrect: false,
      reason: "extra",
      firstErrorIndex: solution.length,
    };
  }

  return { isCorrect: true };
}

/**
 * Calcula una pista accionable según el estado actual de la ruta.
 */
export function computeNextHint(pathBlocks = [], solution = [], flexibleRanges = []) {
  const validation = validateParsonsSolution(pathBlocks, solution, flexibleRanges);

  if (validation.isCorrect) {
    return {
      type: "ready",
      message: "¡Tu secuencia ya está lista! Presiona 'Ejecutar programa' para comprobarla.",
    };
  }

  if (validation.reason === "distractor") {
    return {
      type: "path_error",
      pathIndex: validation.firstErrorIndex,
      message: `El bloque "${validation.distractorBlock.label}" es un distractor. Quítalo de la ruta.`,
    };
  }

  if (validation.reason === "order") {
    return {
      type: "path_error",
      pathIndex: validation.firstErrorIndex,
      message: `Revisa el bloque en el paso ${validation.firstErrorIndex + 1}: no corresponde a esa posición.`,
    };
  }

  // Prefijo válido pero incompleto: indicar el siguiente bloque faltante en la bandeja
  const nextIndex = pathBlocks.length;
  const range = getRangeAtIndex(nextIndex, flexibleRanges);
  let targetId = solution[nextIndex];

  if (range) {
    const usedIds = new Set(pathBlocks.slice(range.start, nextIndex).map((b) => b.id));
    targetId = solution.slice(range.start, range.end + 1).find((id) => !usedIds.has(id)) || targetId;
  }

  return {
    type: "tray_next",
    blockId: targetId,
    message: "Hemos resaltado en la bandeja el siguiente bloque correcto que debes colocar.",
  };
}

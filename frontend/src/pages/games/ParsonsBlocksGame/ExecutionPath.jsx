import CodeBlock from "./CodeBlock";

export default function ExecutionPath({
  pathBlocks,
  removeBlock,
  onMoveBlock,
  onPathDragStart,
  onDropToPath,
  dragOverIndex,
  setDragOverIndex,
  selectedBlockId,
  runningIndex = null,
  errorStepIndex = null,
  disabled = false,
}) {
  const handleDragOver = (e, index) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  return (
    <div className="p-2 sm:p-3 md:p-4 flex flex-col min-h-0 h-full">
      <div className="flex items-center justify-between text-[10px] sm:text-xs uppercase text-slate-400 mb-1.5 sm:mb-2 md:mb-3 tracking-widest font-semibold">
        <span>Ruta de ejecución</span>
        <span className="text-slate-500 normal-case tracking-normal font-medium">
          {pathBlocks.length} {pathBlocks.length === 1 ? "paso" : "pasos"}
        </span>
      </div>

      {selectedBlockId && (
        <div className="text-[10px] sm:text-xs text-cyan-300 mb-2">
          Suelta el bloque sobre una línea resaltada para insertarlo.
        </div>
      )}

      <div
        className="bg-slate-800 border border-dashed border-slate-600 rounded-lg p-2 sm:p-2.5 md:p-3 flex flex-col gap-1 flex-1 min-h-0 overflow-y-auto overflow-x-hidden hide-scrollbar"
        onDragOver={(e) => handleDragOver(e, pathBlocks.length)}
        onDrop={() => onDropToPath(pathBlocks.length)}
      >
        {pathBlocks.length === 0 && dragOverIndex === null && (
          <div className="flex-1 flex items-center justify-center text-center text-slate-500 text-xs sm:text-sm px-4">
            Haz clic en los bloques de la bandeja inferior o arrástralos aquí para armar tu algoritmo
          </div>
        )}

        {pathBlocks.map((block, index) => (
          <div key={block.id}>
            {/* Drop zone */}
            <div
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => {
                e.stopPropagation();
                onDropToPath(index);
              }}
              className={`rounded transition-all my-0.5 ${
                dragOverIndex === index
                  ? "h-2.5 bg-purple-500/80"
                  : selectedBlockId
                  ? "h-2 bg-slate-700/40"
                  : "h-1 bg-transparent"
              }`}
            />

            {/* Block card */}
            <CodeBlock
              block={block}
              stepNumber={index + 1}
              onRemove={disabled ? undefined : () => removeBlock(block.id)}
              onMoveUp={disabled ? undefined : () => onMoveBlock?.(index, -1)}
              onMoveDown={disabled ? undefined : () => onMoveBlock?.(index, 1)}
              canMoveUp={!disabled && index > 0}
              canMoveDown={!disabled && index < pathBlocks.length - 1}
              isRunning={runningIndex === index}
              isError={errorStepIndex === index}
              className="w-full"
              draggable={!disabled}
              onDragStart={!disabled ? () => onPathDragStart(block, index) : undefined}
              onDragEnd={() => setDragOverIndex(null)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => {
                e.stopPropagation();
                onDropToPath(index);
              }}
            />
          </div>
        ))}

        {/* Trailing drop zone */}
        <div
          onDragOver={(e) => handleDragOver(e, pathBlocks.length)}
          onDrop={() => onDropToPath(pathBlocks.length)}
          className={`rounded transition-all mt-0.5 ${
            dragOverIndex === pathBlocks.length
              ? "h-2.5 bg-purple-500/80"
              : selectedBlockId
              ? "h-2 bg-slate-700/40"
              : "h-1.5 bg-transparent"
          }`}
        />
      </div>
    </div>
  );
}

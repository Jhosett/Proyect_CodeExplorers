import CodeBlock from "./CodeBlock";

export default function BlockTray({
  blocks,
  onTrayDragStart,
  onTrayQuickAdd,
  setDragOverIndex,
  pathBlocks,
  selectedBlockId,
  hintBlockId,
  disabled = false,
}) {
  const alreadyInPath = (id) => pathBlocks.some((b) => b.id === id);
  const placedCount = blocks.filter((b) => alreadyInPath(b.id)).length;

  return (
    <div className="bg-slate-800 border-t border-slate-700 p-2 sm:p-3 md:p-4 min-h-[120px] sm:min-h-[140px] md:min-h-[155px] max-h-[180px] sm:max-h-[200px] md:max-h-[220px] flex flex-col">
      <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs uppercase text-slate-400 mb-1.5 sm:mb-2 tracking-widest font-semibold">
        <span>
          Bandeja de bloques<span className="hidden sm:inline"> · Haz clic o arrastra</span>
        </span>
        <span className="text-slate-500 normal-case tracking-normal font-medium shrink-0">
          {placedCount} / {blocks.length} colocados
        </span>
      </div>

      <div className="flex flex-nowrap gap-1.5 sm:gap-2 md:gap-3 overflow-x-auto overflow-y-hidden pb-1 sm:pb-2">
        {blocks.map((block) => {
          const used = alreadyInPath(block.id);
          const isInteractive = !used && !disabled;

          return (
            <CodeBlock
              key={block.id}
              block={block}
              used={used}
              isHinted={hintBlockId === block.id && !used}
              draggable={isInteractive}
              onClick={isInteractive ? () => onTrayQuickAdd?.(block) : undefined}
              onDragStart={isInteractive ? () => onTrayDragStart(block) : undefined}
              onDragEnd={() => setDragOverIndex(null)}
              className={`${selectedBlockId === block.id ? "ring-2 ring-cyan-400" : ""} max-w-[235px] sm:max-w-[300px]`}
            />
          );
        })}
      </div>
    </div>
  );
}

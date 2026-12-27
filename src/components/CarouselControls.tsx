import { ChevronLeft, ChevronRight, LayoutList, RotateCw } from 'lucide-react';

export function CarouselControls({
  current,
  total,
  onPrev,
  onNext,
  onSelect,
  labels,
  prevLabel = '上一項',
  nextLabel = '下一項',
}: {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect?: (index: number) => void;
  labels?: string[];
  prevLabel?: string;
  nextLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          aria-label={prevLabel}
          className="inline-flex items-center justify-center w-9 h-9 bg-white border border-[#D8D0C6] text-[#332015] hover:bg-[#F4F1EC] hover:border-[#332015] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={nextLabel}
          className="inline-flex items-center justify-center w-9 h-9 bg-white border border-[#D8D0C6] text-[#332015] hover:bg-[#F4F1EC] hover:border-[#332015] transition-colors"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5" role="tablist">
        {Array.from({ length: total }).map((_, idx) => {
          const active = idx === current;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={labels?.[idx] ?? `第 ${idx + 1} 項`}
              onClick={() => onSelect?.(idx)}
              className={`h-2 transition-all duration-200 ${
                active ? 'w-7 bg-[#332015]' : 'w-2 bg-[#D6CEC4] hover:bg-[#8C5D32]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export function ViewModeToggle({
  expanded,
  onToggle,
  compactLabel = '互動檢視',
  expandedLabel = '展開全部內容',
}: {
  expanded: boolean;
  onToggle: () => void;
  compactLabel?: string;
  expandedLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-[#D8D0C6] text-[#332015] hover:border-[#332015] hover:bg-[#F4F1EC] transition-colors whitespace-nowrap shrink-0"
    >
      {expanded ? (
        <>
          <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{compactLabel}</span>
        </>
      ) : (
        <>
          <LayoutList className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{expandedLabel}</span>
        </>
      )}
    </button>
  );
}

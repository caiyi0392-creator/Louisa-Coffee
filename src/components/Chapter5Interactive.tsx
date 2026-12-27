import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { TABLE_5_1, TABLE_5_2 } from '../data/reportData';
import { CarouselControls, ViewModeToggle } from './CarouselControls';

// Exact links derived strictly from Table 5-2's 交叉因素 column (no invented links)
const FACTOR_TO_TOWS: Record<string, string[]> = {
  S1: ['SO1', 'ST1'],
  S2: ['ST3'],
  S3: ['ST2'],
  S4: [],
  S5: ['SO2'],
  W1: ['WT1'],
  W2: ['WT1'],
  W3: ['WO1'],
  O1: ['SO1'],
  O2: ['SO2', 'WO1'],
  T1: ['ST3'],
  T2: [],
  T3: ['ST1'],
  T4: ['ST2', 'WT1'],
  T5: [],
  T6: [],
};

const ALL_TOWS_ITEMS = TABLE_5_2.groups.flatMap((g) =>
  g.items.map((item) => ({ ...item, groupKey: g.key, groupHeading: g.heading }))
);

export function Chapter5Interactive() {
  const [selectedFactor, setSelectedFactor] = useState<string | null>(null);
  const [towsFilter, setTowsFilter] = useState<'ALL' | 'SO' | 'WO' | 'ST' | 'WT'>('ALL');
  const [towsMode, setTowsMode] = useState<'grid' | 'carousel'>('grid');
  const [towsIdx, setTowsIdx] = useState(0);

  const highlightedTows = useMemo(
    () => (selectedFactor ? FACTOR_TO_TOWS[selectedFactor] || [] : []),
    [selectedFactor]
  );

  const toggleFactor = (code: string) => {
    setSelectedFactor((prev) => (prev === code ? null : code));
  };

  const filteredGroups =
    towsFilter === 'ALL'
      ? TABLE_5_2.groups
      : TABLE_5_2.groups.filter((g) => g.key === towsFilter);

  const activeCarouselItem = ALL_TOWS_ITEMS[towsIdx];

  return (
    <section id="chapter-4" className="scroll-mt-24">
      <div className="pb-5 border-b-2 border-[#332015] mb-6">
        <div className="text-xs font-medium tracking-[0.14em] text-[#7D4E24] mb-1.5">
          SWOT & TOWS MATRIX
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1714]">
          第四章 SWOT / TOWS
        </h1>
      </div>

      <p className="text-[15px] leading-[1.85] text-[#4A423B] max-w-3xl mb-10">
        本章整合第一章總體環境（PESTEL）、第二章波特五力，以及第三章內部環境與財務表現的分析結果，重新歸納路易莎目前的優勢、劣勢、機會與威脅，並據以形成具實證基礎的交叉策略方向，作為下一章檢視現行策略問題與改善措施的對照依據。
      </p>

      {/* 4.1 Interactive 2x2 SWOT Quadrant Grid */}
      <div id="sec-4-1" className="scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#E4DFD8]">
          <h3 className="font-serif text-xl font-bold text-[#1C1714]">4.1 SWOT 分析</h3>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#70665C]">
              {selectedFactor
                ? `已選取 ${selectedFactor}（${
                    highlightedTows.length > 0
                      ? `對應表4-2：${highlightedTows.join('、')}`
                      : '表4-2未列交叉項目'
                  }）`
                : '點擊任一因素可標示其在表4-2之對應策略'}
            </span>
            {selectedFactor && (
              <button
                type="button"
                onClick={() => setSelectedFactor(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[#332015] text-white hover:bg-[#24160E] transition-colors"
              >
                <X className="w-3 h-3" aria-hidden="true" />
                <span>清除</span>
              </button>
            )}
          </div>
        </div>

        <div className="text-sm font-serif font-bold text-[#1C1714]">{TABLE_5_1.title}</div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Strengths */}
          <SwotQuadrant
            tag="內部因素 · 正面因素"
            title={TABLE_5_1.internal.strengthsTitle}
            items={TABLE_5_1.internal.strengths}
            selectedFactor={selectedFactor}
            onSelect={toggleFactor}
          />
          {/* Weaknesses */}
          <SwotQuadrant
            tag="內部因素 · 負面因素"
            title={TABLE_5_1.internal.weaknessesTitle}
            items={TABLE_5_1.internal.weaknesses}
            selectedFactor={selectedFactor}
            onSelect={toggleFactor}
          />
          {/* Opportunities */}
          <SwotQuadrant
            tag="外部因素 · 正面因素"
            title={TABLE_5_1.external.opportunitiesTitle}
            items={TABLE_5_1.external.opportunities}
            selectedFactor={selectedFactor}
            onSelect={toggleFactor}
          />
          {/* Threats */}
          <SwotQuadrant
            tag="外部因素 · 負面因素"
            title={TABLE_5_1.external.threatsTitle}
            items={TABLE_5_1.external.threats}
            selectedFactor={selectedFactor}
            onSelect={toggleFactor}
          />
        </div>
      </div>

      {/* 4.2 TOWS Interactive Matrix & Rotational Carousel */}
      <div id="sec-4-2" className="scroll-mt-24 mt-14 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#E4DFD8]">
          <h3 className="font-serif text-xl font-bold text-[#1C1714]">4.2 TOWS 交叉策略分析</h3>
          <ViewModeToggle
            expanded={towsMode === 'grid'}
            onToggle={() => setTowsMode((m) => (m === 'grid' ? 'carousel' : 'grid'))}
            compactLabel="切換為卡片輪播"
            expandedLabel="展開全部策略矩陣"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-serif text-base font-bold text-[#1C1714]">{TABLE_5_2.title}</h4>
          {towsMode === 'grid' && (
            <div
              className="inline-flex items-center gap-1 p-1 bg-[#F4F1EC] border border-[#E4DFD8]"
              role="tablist"
              aria-label="篩選 TOWS 策略類型"
            >
              {(['ALL', 'SO', 'WO', 'ST', 'WT'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={towsFilter === key}
                  onClick={() => setTowsFilter(key)}
                  className={`px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    towsFilter === key
                      ? 'bg-white text-[#332015] shadow-xs'
                      : 'text-[#62584E] hover:text-[#1C1714]'
                  }`}
                >
                  {key === 'ALL' ? '全部' : key}
                </button>
              ))}
            </div>
          )}
        </div>

        {towsMode === 'carousel' ? (
          <div className="bg-white border border-[#E4DFD8] p-6 space-y-5">
            <div className="flex flex-wrap gap-1.5" role="tablist">
              {ALL_TOWS_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === towsIdx}
                  onClick={() => setTowsIdx(idx)}
                  className={`px-3 py-1.5 font-mono text-xs font-semibold border transition-colors ${
                    idx === towsIdx
                      ? 'bg-[#332015] text-white border-[#332015]'
                      : highlightedTows.includes(item.id)
                        ? 'bg-[#EFE8DE] text-[#332015] border-[#7D4E24]'
                        : 'bg-[#FAF8F5] text-[#4A423B] border-[#E4DFD8] hover:border-[#7D4E24]'
                  }`}
                >
                  {item.id}
                </button>
              ))}
            </div>

            <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-6">
              <div className="text-xs font-medium text-[#70665C] mb-2">
                {activeCarouselItem.groupHeading}
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-4 border-b border-[#E4DFD8]">
                <span className="font-mono text-xl font-bold text-[#332015]">
                  {activeCarouselItem.id}
                </span>
                <span className="font-mono text-xs font-semibold text-[#7D4E24]">
                  交叉因素：{activeCarouselItem.factors}
                </span>
              </div>
              <p className="text-[15px] leading-[1.85] text-[#2D2722]">
                {activeCarouselItem.strategy}
              </p>
            </div>

            <CarouselControls
              current={towsIdx}
              total={ALL_TOWS_ITEMS.length}
              onPrev={() => setTowsIdx((p) => (p - 1 + ALL_TOWS_ITEMS.length) % ALL_TOWS_ITEMS.length)}
              onNext={() => setTowsIdx((p) => (p + 1) % ALL_TOWS_ITEMS.length)}
              onSelect={setTowsIdx}
              labels={ALL_TOWS_ITEMS.map((i) => i.id)}
              prevLabel="上一項策略"
              nextLabel="下一項策略"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGroups.map((group) => (
              <div
                key={group.key}
                className={`bg-white border border-[#E4DFD8] p-5 flex flex-col gap-4 ${
                  towsFilter !== 'ALL' ? 'md:col-span-2' : ''
                }`}
              >
                <div className="pb-3 border-b border-[#EAE5DC]">
                  <div className="font-mono text-xs font-semibold text-[#7D4E24] mb-1">
                    {group.key} 策略
                  </div>
                  <div className="text-sm font-semibold text-[#332015] leading-relaxed">
                    {group.heading}
                  </div>
                </div>

                <div className="space-y-3">
                  {group.items.map((item) => {
                    const isHighlighted = highlightedTows.includes(item.id);
                    const isDimmed = selectedFactor !== null && !isHighlighted;
                    return (
                      <div
                        key={item.id}
                        className={`p-4 border transition-all duration-200 ${
                          isHighlighted
                            ? 'bg-[#EFE8DE] border-[#7D4E24]'
                            : isDimmed
                              ? 'bg-[#FAF9F7] border-[#EAE5DC] opacity-45'
                              : 'bg-[#FAF8F5] border-[#E4DFD8]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-sm font-bold text-[#332015]">
                            {item.id}
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#7D4E24]">
                            {item.factors}
                          </span>
                        </div>
                        <p className="text-sm leading-[1.8] text-[#2D2722]">{item.strategy}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SwotQuadrant({
  tag,
  title,
  items,
  selectedFactor,
  onSelect,
}: {
  tag: string;
  title: string;
  items: { code: string; title: string; text: string }[];
  selectedFactor: string | null;
  onSelect: (code: string) => void;
}) {
  return (
    <div className="bg-white border border-[#E4DFD8] p-5 flex flex-col">
      <div className="pb-3 mb-4 border-b border-[#EAE5DC] flex items-baseline justify-between gap-2">
        <h4 className="font-serif text-lg font-bold text-[#332015]">{title}</h4>
        <span className="text-[11px] font-medium text-[#70665C]">{tag}</span>
      </div>
      <div className="space-y-2.5 flex-1">
        {items.map((item) => {
          const isSelected = selectedFactor === item.code;
          const links = FACTOR_TO_TOWS[item.code] || [];
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => onSelect(item.code)}
              className={`w-full text-left p-3.5 border transition-all duration-150 ${
                isSelected
                  ? 'bg-[#332015] text-white border-[#332015]'
                  : 'bg-[#FAF8F5] text-[#2D2722] border-[#E4DFD8] hover:border-[#7D4E24]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className={`font-mono text-xs font-bold ${
                    isSelected ? 'text-[#E3C6A4]' : 'text-[#7D4E24]'
                  }`}
                >
                  {item.code}
                </span>
                {links.length > 0 && (
                  <span
                    className={`font-mono text-[10px] ${
                      isSelected ? 'text-[#E3C6A4]' : 'text-[#70665C]'
                    }`}
                  >
                    → {links.join(', ')}
                  </span>
                )}
              </div>
              <p className="text-sm leading-[1.7]">
                <span className={`font-semibold ${isSelected ? 'text-white' : 'text-[#1C1714]'}`}>
                  {item.title}
                </span>
                {item.text}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

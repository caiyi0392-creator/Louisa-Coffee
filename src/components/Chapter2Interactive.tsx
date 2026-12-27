import { useState } from 'react';
import {
  CHAPTER_2_FORCES,
  CHAPTER_2_1_COMPETITORS,
  TABLE_2_1,
  TABLE_2_2,
} from '../data/reportData';
import { StoreCountComparisonChart } from './ReportCharts';
import { CarouselControls, ViewModeToggle } from './CarouselControls';

function LevelIndicator({ level }: { level: string }) {
  const filled = level === '高' ? 3 : level === '中' ? 2 : 1;
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className="text-xs font-semibold">{level}</span>
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={`w-3 h-1.5 ${
              i <= filled
                ? level === '高'
                  ? 'bg-[#332015]'
                  : 'bg-[#8C5D32]'
                : 'bg-[#E4DFD8]'
            }`}
          />
        ))}
      </span>
    </span>
  );
}

export function Chapter2Interactive() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const summaryIdx = CHAPTER_2_FORCES.length;
  const isSummary = activeIdx === summaryIdx;
  const activeForce = CHAPTER_2_FORCES[isSummary ? 0 : activeIdx];

  const selectById = (id: string) => {
    const idx = CHAPTER_2_FORCES.findIndex((f) => f.id === id);
    if (idx !== -1) setActiveIdx(idx);
  };

  const handleQuickJump = (idx: number) => {
    setActiveIdx(idx);
    const targetId = showAll
      ? idx === summaryIdx
        ? 'sec-2-6'
        : CHAPTER_2_FORCES[idx].secId
      : 'five-forces-stage-panel';
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const quickJumpLabels = [
    '現有競爭者的競爭程度',
    '潛在進入者的威脅',
    '替代品的威脅',
    '供應商的議價能力',
    '消費者的議價能力',
  ];

  return (
    <section id="chapter-2" className="scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-[#332015] mb-6">
        <div>
          <div className="text-xs font-medium tracking-[0.14em] text-[#7D4E24] mb-1.5">
            PORTER'S FIVE FORCES
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1714]">
            第二章 產業分析：波特五力分析（Porter's Five Forces）
          </h1>
        </div>
        <ViewModeToggle
          expanded={showAll}
          onToggle={() => setShowAll((v) => !v)}
          compactLabel="返回五力互動圖"
          expandedLabel="展開五力全部內容"
        />
      </div>

      <p className="text-[15px] leading-[1.85] text-[#4A423B] max-w-4xl mb-6">
        本章以波特五力分析架構，探討台灣連鎖咖啡及相關餐飲產業的競爭程度，分析現有競爭者、潛在進入者、替代品、供應商及消費者對產業獲利的影響。
      </p>

      {/* Dedicated Five Forces Quick-Jump Bar + Summary Button (exclusively inside this page) */}
      <div className="bg-white border border-[#E4DFD8] p-4 mb-8">
        <div className="text-xs font-medium text-[#70665C] mb-2.5">
          波特五力分析五大項目快速跳轉
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {CHAPTER_2_FORCES.map((force, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={force.id}
                type="button"
                onClick={() => handleQuickJump(idx)}
                className={`px-3.5 py-2.5 text-left text-xs font-semibold border transition-colors flex items-center justify-between gap-2 ${
                  isActive
                    ? 'bg-[#332015] text-white border-[#332015]'
                    : 'bg-[#FAF8F5] text-[#1C1714] border-[#E4DFD8] hover:border-[#7D4E24] hover:bg-white'
                }`}
              >
                <span className="leading-snug">{quickJumpLabels[idx]}</span>
                <span
                  className={`font-mono text-[10px] shrink-0 ${
                    isActive ? 'text-[#E3C6A4]' : 'text-[#7D4E24]'
                  }`}
                >
                  程度：{force.level}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleQuickJump(summaryIdx)}
            className={`px-3.5 py-2.5 text-left text-xs font-semibold border transition-colors flex items-center justify-between gap-2 ${
              isSummary
                ? 'bg-[#332015] text-white border-[#332015]'
                : 'bg-[#FAF8F5] text-[#1C1714] border-[#E4DFD8] hover:border-[#7D4E24] hover:bg-white'
            }`}
          >
            <span className="leading-snug">總結</span>
            <span
              className={`font-mono text-[10px] shrink-0 ${
                isSummary ? 'text-[#E3C6A4]' : 'text-[#7D4E24]'
              }`}
            >
              SUM
            </span>
          </button>
        </div>
      </div>

      {!showAll ? (
        isSummary ? (
          <div id="five-forces-stage-panel" className="scroll-mt-24">
            <FiveForcesSummaryView
              onSelectForce={(idx) => handleQuickJump(idx)}
            />
          </div>
        ) : (
          <div
            id="five-forces-stage-panel"
            className="scroll-mt-24 grid grid-cols-1 xl:grid-cols-[400px_1fr] gap-6 items-stretch"
          >
            {/* Interactive Spatial Five Forces Cross-Diagram */}
            <div className="bg-white border border-[#E4DFD8] p-5 flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-[#70665C] mb-4 text-center">
                  點擊任一力量節點檢視完整分析
                </div>
                <div className="grid grid-cols-3 gap-2.5 items-center max-w-[360px] mx-auto my-2">
                  {/* Top Row: Potential Entrants */}
                  <div />
                  <ForceNodeButton
                    id="entrants"
                    label="潛在進入者"
                    level="中"
                    active={activeForce.id === 'entrants'}
                    onClick={() => selectById('entrants')}
                  />
                  <div />

                  {/* Middle Row: Suppliers — Rivalry Hub — Buyers */}
                  <ForceNodeButton
                    id="suppliers"
                    label="供應商議價"
                    level="中"
                    active={activeForce.id === 'suppliers'}
                    onClick={() => selectById('suppliers')}
                  />
                  <ForceNodeButton
                    id="rivalry"
                    label="現有競爭者"
                    level="高"
                    isCenter
                    active={activeForce.id === 'rivalry'}
                    onClick={() => selectById('rivalry')}
                  />
                  <ForceNodeButton
                    id="buyers"
                    label="消費者議價"
                    level="高"
                    active={activeForce.id === 'buyers'}
                    onClick={() => selectById('buyers')}
                  />

                  {/* Bottom Row: Substitutes */}
                  <div />
                  <ForceNodeButton
                    id="substitutes"
                    label="替代品威脅"
                    level="高"
                    active={activeForce.id === 'substitutes'}
                    onClick={() => selectById('substitutes')}
                  />
                  <div />
                </div>

                <p className="text-[11px] text-[#70665C] text-center mt-4">
                  評級依據表2-2原始資料標示（高：3格 / 中：2格）
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-[#EAE5DC]">
                <CarouselControls
                  current={activeIdx}
                  total={CHAPTER_2_FORCES.length}
                  onPrev={() =>
                    setActiveIdx((p) => (p - 1 + CHAPTER_2_FORCES.length) % CHAPTER_2_FORCES.length)
                  }
                  onNext={() => setActiveIdx((p) => (p + 1) % CHAPTER_2_FORCES.length)}
                  onSelect={setActiveIdx}
                  labels={CHAPTER_2_FORCES.map((f) => f.shortLabel)}
                  prevLabel="上一力"
                  nextLabel="下一力"
                />
              </div>
            </div>

            {/* Detail Inspector Panel */}
            <div className="bg-white border border-[#E4DFD8] p-6 md:p-7 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E4DFD8]">
                <h3 id={activeForce.secId} className="font-serif text-xl font-bold text-[#1C1714]">
                  {activeForce.fullTitle}
                </h3>
                <LevelIndicator level={activeForce.level} />
              </div>
              <ForceDetailBody force={activeForce} />
            </div>
          </div>
        )
      ) : (
        <div className="space-y-6">
          {CHAPTER_2_FORCES.map((force) => (
            <div
              key={force.id}
              id={force.secId}
              className="scroll-mt-24 bg-white border border-[#E4DFD8] p-6 md:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-[#E4DFD8]">
                <h3 className="font-serif text-xl font-bold text-[#1C1714]">{force.fullTitle}</h3>
                <LevelIndicator level={force.level} />
              </div>
              <ForceDetailBody force={force} />
            </div>
          ))}

          <FiveForcesSummaryView
            onSelectForce={(idx) => {
              document
                .getElementById(CHAPTER_2_FORCES[idx].secId)
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          />
        </div>
      )}
    </section>
  );
}

function FiveForcesSummaryView({
  onSelectForce,
}: {
  onSelectForce: (idx: number) => void;
}) {
  return (
    <div id="sec-2-6" className="scroll-mt-24 bg-white border border-[#E4DFD8] p-6 md:p-7 space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E4DFD8]">
        <h3 className="font-serif text-xl font-bold text-[#1C1714]">
          2.6 波特五力分析總結
        </h3>
        <span className="font-mono text-xs text-[#7D4E24]">SUM</span>
      </div>

      {/* Interactive 5-Force Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {TABLE_2_2.rows.map((row, idx) => (
          <button
            key={row.force}
            type="button"
            onClick={() => onSelectForce(idx)}
            className="text-left p-4 bg-[#FAF8F5] text-[#1C1714] border border-[#E4DFD8] hover:border-[#332015] hover:bg-white transition-colors flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-serif text-sm font-bold text-[#332015]">{row.force}</span>
              <span className="font-mono text-xs font-semibold text-[#7D4E24]">{row.level}</span>
            </div>
            <p className="text-xs leading-relaxed text-[#4A423B]">{row.reasons}</p>
          </button>
        ))}
      </div>

      {/* Verbatim Table 2-2 */}
      <div>
        <h4 className="font-serif text-sm font-bold text-[#1C1714] mb-3">{TABLE_2_2.title}</h4>
        <div className="overflow-x-auto border border-[#E4DFD8] bg-white">
          <table className="w-full text-sm border-collapse min-w-[540px]">
            <thead>
              <tr className="bg-[#332015] text-white">
                <th className="py-3 px-4 text-left font-medium w-[150px]">{TABLE_2_2.headers[0]}</th>
                <th className="py-3 px-4 text-left font-medium w-[130px]">{TABLE_2_2.headers[1]}</th>
                <th className="py-3 px-4 text-left font-medium">{TABLE_2_2.headers[2]}</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_2_2.rows.map((row, idx) => (
                <tr
                  key={row.force}
                  className={`border-b border-[#E4DFD8] last:border-b-0 ${
                    idx % 2 === 1 ? 'bg-[#FAF8F5]' : 'bg-white'
                  }`}
                >
                  <td className="py-3 px-4 font-semibold text-[#1C1714] whitespace-nowrap">
                    {row.force}
                  </td>
                  <td className="py-3 px-4">
                    <LevelIndicator level={row.level} />
                  </td>
                  <td className="py-3 px-4 text-[#2D2722]">{row.reasons}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ForceNodeButton({
  id,
  label,
  level,
  active,
  isCenter = false,
  onClick,
}: {
  id: string;
  label: string;
  level: string;
  active: boolean;
  isCenter?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-force={id}
      onClick={onClick}
      className={`aspect-square w-full flex flex-col items-center justify-center p-2 border text-center transition-all duration-200 ${
        active
          ? 'bg-[#332015] text-white border-[#332015] shadow-sm scale-[1.03]'
          : isCenter
            ? 'bg-[#F4F1EC] text-[#332015] border-[#C9C0B4] hover:border-[#332015]'
            : 'bg-white text-[#1C1714] border-[#D8D0C6] hover:border-[#7D4E24] hover:bg-[#FAF8F5]'
      }`}
    >
      <span className="font-serif text-xs sm:text-[13px] font-bold leading-snug">{label}</span>
      <span
        className={`mt-1.5 font-mono text-[11px] font-semibold ${
          active ? 'text-[#E3C6A4]' : 'text-[#7D4E24]'
        }`}
      >
        程度：{level}
      </span>
    </button>
  );
}

function ForceDetailBody({ force }: { force: (typeof CHAPTER_2_FORCES)[number] }) {
  return (
    <div className="space-y-4 text-[15px] leading-[1.85] text-[#2D2722]">
      {force.id === 'rivalry' ? (
        <>
          <p>{force.paragraphs[0]}</p>
          <p>{force.paragraphs[1]}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3">
            {CHAPTER_2_1_COMPETITORS.map((comp) => (
              <div key={comp.name} className="bg-[#FAF8F5] border border-[#E4DFD8] p-4">
                <div className="font-serif text-sm font-bold text-[#332015] mb-1">
                  {comp.name}
                </div>
                <div className="text-xs leading-relaxed text-[#4A423B]">{comp.description}</div>
              </div>
            ))}
          </div>
          <p>{force.paragraphs[2]}</p>
          <StoreCountComparisonChart />
        </>
      ) : force.id === 'substitutes' ? (
        <>
          <p>{force.paragraphs[0]}</p>
          <div className="pt-2">
            <div className="font-serif text-sm font-bold text-[#1C1714] mb-3">{TABLE_2_1.title}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TABLE_2_1.rows.map((row) => (
                <div key={row.type} className="bg-[#FAF8F5] border border-[#E4DFD8] p-4">
                  <div className="font-serif text-sm font-bold text-[#332015] mb-1.5">
                    {row.type}
                  </div>
                  <div className="text-xs text-[#70665C] mb-0.5">代表品牌／產品</div>
                  <div className="text-xs font-medium text-[#1C1714] mb-2">{row.brands}</div>
                  <div className="text-xs text-[#70665C] mb-0.5">主要競爭優勢</div>
                  <div className="text-xs text-[#4A423B]">{row.advantage}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        force.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)
      )}
    </div>
  );
}

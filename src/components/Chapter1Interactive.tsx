import { useState } from 'react';
import {
  CHAPTER_1_1_PILLARS,
  CHAPTER_1_3_ITEMS,
  CHAPTER_1_4_ITEMS,
  TABLE_1_1,
  TABLE_1_2,
  TABLE_1_3,
} from '../data/reportData';
import {
  MarketSizeChart,
  OperatingChallengesChart,
  CoffeeChannelsChart,
} from './ReportCharts';
import { CarouselControls, ViewModeToggle } from './CarouselControls';

type PestelKey = 'p' | 'e' | 's' | 't' | 'env' | 'sum';

const PESTEL_NODES: {
  key: PestelKey;
  code: string;
  short: string;
  title: string;
  secId: string;
}[] = [
  { key: 'p', code: 'P & L', short: '政治與法律', title: '1.1 政治與法律環境（Political & Legal）', secId: 'sec-1-1' },
  { key: 'e', code: 'E', short: '經濟環境', title: '1.2 經濟環境（Economic）', secId: 'sec-1-2' },
  { key: 's', code: 'S', short: '社會文化', title: '1.3 社會文化環境（Social）', secId: 'sec-1-3' },
  { key: 't', code: 'T', short: '科技環境', title: '1.4 科技環境（Technological）', secId: 'sec-1-4' },
  { key: 'env', code: 'ENV', short: '環境與永續', title: '1.5 環境與永續因素（Environmental）', secId: 'sec-1-5' },
  { key: 'sum', code: 'SUM', short: '總結矩陣', title: '1.6 總體環境分析小結', secId: 'sec-1-6' },
];

export function Chapter1Interactive() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [socialIdx, setSocialIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const activeNode = PESTEL_NODES[activeIdx];

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + PESTEL_NODES.length) % PESTEL_NODES.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % PESTEL_NODES.length);

  const handleQuickJump = (idx: number) => {
    setActiveIdx(idx);
    const targetId = showAll ? PESTEL_NODES[idx].secId : 'pestel-stage-panel';
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const quickJumpLabels = [
    '政治與法律（Political & Legal）',
    '經濟（Economic）',
    '社會（Social）',
    '科技（Technological）',
    '環境（Environmental）',
    '總結',
  ];

  const ORBITAL_NODES = PESTEL_NODES.filter((n) => n.key !== 'sum');

  // SVG orbital ring positions for 5 nodes evenly placed around a circle
  const wheelRadius = 112;
  const center = 156;

  return (
    <section id="chapter-1" className="scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-[#332015] mb-6">
        <div>
          <div className="text-xs font-medium tracking-[0.14em] text-[#7D4E24] mb-1.5">
            PESTEL FRAMEWORK
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1714]">
            第一章 總體環境分析
          </h1>
        </div>
        <ViewModeToggle
          expanded={showAll}
          onToggle={() => setShowAll((v) => !v)}
          compactLabel="返回旋轉輪播探索"
          expandedLabel="展開六大構面全文"
        />
      </div>

      <p className="text-[15px] leading-[1.85] text-[#4A423B] max-w-4xl mb-6">
        總體環境分析主要採用 PESTEL 架構，從政治與法律、經濟、社會、科技、環境及永續等面向，分析台灣咖啡及餐飲市場所面臨的外部環境變化。
      </p>

      {/* Dedicated 6-Button PESTEL Quick-Jump Bar (exclusively inside this page) */}
      <div className="bg-white border border-[#E4DFD8] p-4 mb-8">
        <div className="text-xs font-medium text-[#70665C] mb-2.5">
          PESTEL 六大構面快速跳轉
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {PESTEL_NODES.map((node, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={node.key}
                type="button"
                onClick={() => handleQuickJump(idx)}
                className={`px-3.5 py-2.5 text-left text-xs font-semibold border transition-colors flex items-center justify-between gap-2 ${
                  isActive
                    ? 'bg-[#332015] text-white border-[#332015]'
                    : 'bg-[#FAF8F5] text-[#1C1714] border-[#E4DFD8] hover:border-[#7D4E24] hover:bg-white'
                }`}
              >
                <span>{quickJumpLabels[idx]}</span>
                <span
                  className={`font-mono text-[10px] shrink-0 ${
                    isActive ? 'text-[#E3C6A4]' : 'text-[#7D4E24]'
                  }`}
                >
                  {node.code}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {!showAll ? (
        <div
          id="pestel-stage-panel"
          className={`scroll-mt-24 grid grid-cols-1 gap-6 items-stretch ${
            activeNode.key === 'sum' ? '' : 'xl:grid-cols-[340px_1fr]'
          }`}
        >
          {/* Interactive Orbital PESTEL Dial (hidden on summary view) */}
          {activeNode.key !== 'sum' && (
          <div className="bg-white border border-[#E4DFD8] p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-[#70665C] mb-3 text-center">
                點擊環形節點旋轉切換分析構面
              </div>
              <div className="relative mx-auto w-[312px] h-[312px] max-w-full">
                <svg viewBox="0 0 312 312" className="w-full h-full" role="presentation">
                  <circle
                    cx={center}
                    cy={center}
                    r={wheelRadius}
                    fill="none"
                    stroke="#E4DFD8"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={center}
                    cy={center}
                    r={62}
                    fill="#F4F1EC"
                    stroke="#D8D0C6"
                    strokeWidth="1"
                  />
                  {/* Connector line to active node */}
                  {ORBITAL_NODES.map((node, idx) => {
                    const angle = (idx * 72 - 90) * (Math.PI / 180);
                    const x = center + wheelRadius * Math.cos(angle);
                    const y = center + wheelRadius * Math.sin(angle);
                    const isActive = activeNode.key === node.key;
                    return (
                      <line
                        key={node.key}
                        x1={center}
                        y1={center}
                        x2={x}
                        y2={y}
                        stroke={isActive ? '#332015' : '#EAE5DC'}
                        strokeWidth={isActive ? 2 : 1}
                      />
                    );
                  })}
                </svg>

                {/* Center readout */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[116px] text-center px-2">
                    <div className="font-serif text-base font-bold text-[#332015] leading-snug">
                      總體環境
                    </div>
                  </div>
                </div>

                {/* Clickable orbital buttons */}
                {ORBITAL_NODES.map((node, idx) => {
                  const angle = (idx * 72 - 90) * (Math.PI / 180);
                  const leftPct = ((center + wheelRadius * Math.cos(angle)) / 312) * 100;
                  const topPct = ((center + wheelRadius * Math.sin(angle)) / 312) * 100;
                  const isActive = activeNode.key === node.key;
                  return (
                    <button
                      key={node.key}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-[76px] h-[54px] flex flex-col items-center justify-center border text-center transition-all duration-200 ${
                        isActive
                          ? 'bg-[#332015] text-white border-[#332015] scale-105 shadow-sm z-10'
                          : 'bg-white text-[#2D2722] border-[#D8D0C6] hover:border-[#7D4E24] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] font-semibold leading-none mb-1 ${
                          isActive ? 'text-[#E3C6A4]' : 'text-[#7D4E24]'
                        }`}
                      >
                        {node.code}
                      </span>
                      <span className="text-[11px] font-medium leading-tight whitespace-nowrap">
                        {node.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#EAE5DC]">
              <CarouselControls
                current={activeIdx}
                total={PESTEL_NODES.length}
                onPrev={handlePrev}
                onNext={handleNext}
                onSelect={setActiveIdx}
                labels={PESTEL_NODES.map((n) => n.short)}
                prevLabel="上一構面"
                nextLabel="下一構面"
              />
            </div>
          </div>
          )}

          {/* Active Stage Content Panel */}
          <div className="bg-white border border-[#E4DFD8] p-6 md:p-7 flex flex-col">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#E4DFD8]">
              <h3 id={activeNode.secId} className="font-serif text-xl font-bold text-[#1C1714]">
                {activeNode.title}
              </h3>
              <span className="font-mono text-xs text-[#7D4E24]">{activeNode.code}</span>
            </div>

            <div className="flex-1">
              {activeNode.key === 'p' && <PestelPoliticalContent />}
              {activeNode.key === 'e' && <PestelEconomicContent />}
              {activeNode.key === 's' && (
                <PestelSocialContent
                  socialIdx={socialIdx}
                  setSocialIdx={setSocialIdx}
                  carouselMode
                />
              )}
              {activeNode.key === 't' && <PestelTechContent />}
              {activeNode.key === 'env' && <PestelEnvContent />}
              {activeNode.key === 'sum' && <PestelSummaryContent />}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          <div id="sec-1-1" className="scroll-mt-24 bg-white border border-[#E4DFD8] p-6 md:p-7">
            <h3 className="font-serif text-xl font-bold text-[#1C1714] pb-3 mb-5 border-b border-[#E4DFD8]">
              1.1 政治與法律環境（Political & Legal）
            </h3>
            <PestelPoliticalContent />
          </div>

          <div id="sec-1-2" className="scroll-mt-24 bg-white border border-[#E4DFD8] p-6 md:p-7">
            <h3 className="font-serif text-xl font-bold text-[#1C1714] pb-3 mb-5 border-b border-[#E4DFD8]">
              1.2 經濟環境（Economic）
            </h3>
            <PestelEconomicContent />
          </div>

          <div id="sec-1-3" className="scroll-mt-24 bg-white border border-[#E4DFD8] p-6 md:p-7">
            <h3 className="font-serif text-xl font-bold text-[#1C1714] pb-3 mb-5 border-b border-[#E4DFD8]">
              1.3 社會文化環境（Social）
            </h3>
            <PestelSocialContent
              socialIdx={socialIdx}
              setSocialIdx={setSocialIdx}
              carouselMode={false}
            />
          </div>

          <div id="sec-1-4" className="scroll-mt-24 bg-white border border-[#E4DFD8] p-6 md:p-7">
            <h3 className="font-serif text-xl font-bold text-[#1C1714] pb-3 mb-5 border-b border-[#E4DFD8]">
              1.4 科技環境（Technological）
            </h3>
            <PestelTechContent />
          </div>

          <div id="sec-1-5" className="scroll-mt-24 bg-white border border-[#E4DFD8] p-6 md:p-7">
            <h3 className="font-serif text-xl font-bold text-[#1C1714] pb-3 mb-5 border-b border-[#E4DFD8]">
              1.5 環境與永續因素（Environmental）
            </h3>
            <PestelEnvContent />
          </div>

          <div id="sec-1-6" className="scroll-mt-24 bg-white border border-[#E4DFD8] p-6 md:p-7">
            <h3 className="font-serif text-xl font-bold text-[#1C1714] pb-3 mb-5 border-b border-[#E4DFD8]">
              1.6 總體環境分析小結
            </h3>
            <PestelSummaryContent />
          </div>
        </div>
      )}
    </section>
  );
}

function PestelPoliticalContent() {
  return (
    <div className="space-y-5">
      <p className="text-[15px] leading-[1.8] text-[#2D2722]">
        台灣餐飲業的營運受到食品安全、勞動基準、環境保護及消費者權益四大核心法規體系的規範。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CHAPTER_1_1_PILLARS.map((pillar) => (
          <div key={pillar.code} className="bg-[#FAF8F5] border border-[#E4DFD8] p-5">
            <div className="mb-2">
              <span className="font-serif text-base font-bold text-[#332015]">{pillar.title}</span>
            </div>
            <p className="text-sm leading-[1.8] text-[#2D2722]">{pillar.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PestelEconomicContent() {
  return (
    <div className="space-y-7">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="space-y-4">
          <p className="text-sm leading-[1.8] text-[#2D2722]">
            台灣咖啡市場已發展為具有相當經濟規模的成熟消費市場。根據未來流通研究所2026年市場分析，台灣咖啡市場規模於2025年約達1,121億元，預估2026年將成長至約1,177.1億元，並有望於2030年達到1,406.6億元。此外，2025年台灣咖啡消費總杯數約為44.3億杯，平均每人每年消費約190杯，顯示咖啡已逐漸融入民眾日常生活，市場需求穩定且具備持續成長的發展潛力。
          </p>
          <div className="font-serif text-sm font-bold text-[#1C1714]">{TABLE_1_1.title}</div>
          <div className="overflow-x-auto border border-[#E4DFD8]">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-[#332015] text-white">
                  <th className="py-2.5 px-3 text-left font-medium">{TABLE_1_1.headers[0]}</th>
                  <th className="py-2.5 px-3 text-right font-medium">{TABLE_1_1.headers[1]}</th>
                  <th className="py-2.5 px-3 text-left font-medium">{TABLE_1_1.headers[2]}</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_1_1.rows.map((r, i) => (
                  <tr key={r.year} className={i % 2 === 1 ? 'bg-[#FAF8F5]' : 'bg-white'}>
                    <td className="py-2.5 px-3 font-medium border-b border-[#E4DFD8]">{r.year}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums border-b border-[#E4DFD8]">{r.scaleText}</td>
                    <td className="py-2.5 px-3 text-[#4A423B] border-b border-[#E4DFD8]">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#70665C]">{TABLE_1_1.source}</p>
          <MarketSizeChart />
        </div>

        <div className="space-y-4">
          <p className="text-sm leading-[1.8] text-[#2D2722]">
            餐飲業主要成本包含食材、人事、租金及能源支出，其中食材價格及人力成本對營運獲利具有直接影響。根據經濟部統計處《批發、零售及餐飲業經營實況調查報告》，2025年5月餐飲業者面臨的主要經營困境如下：
          </p>
          <div className="font-serif text-sm font-bold text-[#1C1714]">{TABLE_1_2.title}</div>
          <div className="overflow-x-auto border border-[#E4DFD8]">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-[#332015] text-white">
                  <th className="py-2.5 px-3 text-left font-medium">{TABLE_1_2.headers[0]}</th>
                  <th className="py-2.5 px-3 text-right font-medium">{TABLE_1_2.headers[1]}</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_1_2.rows.map((r, i) => (
                  <tr key={r.issue} className={i % 2 === 1 ? 'bg-[#FAF8F5]' : 'bg-white'}>
                    <td className="py-2 px-3 font-medium border-b border-[#E4DFD8]">{r.issue}</td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums border-b border-[#E4DFD8]">{r.shareText}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#70665C]">{TABLE_1_2.source}</p>
          <OperatingChallengesChart />
        </div>
      </div>

      {/* Item 3 visual callout strip */}
      <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <p className="text-sm leading-[1.8] text-[#2D2722] flex-1">
          台灣連鎖暨加盟協會（TCFA）在2026年4月公布的普查數據顯示，2025年全台連鎖品牌總店數為114,576店，較前一年淨減4,376店（年減3.7%），同時直營店占比達52.3%，自2017年以來首度超越加盟店（47.7%）。
        </p>
        <div className="w-full md:w-64 shrink-0">
          <div className="flex justify-between text-xs mb-1.5 font-mono tabular-nums">
            <span className="font-semibold text-[#332015]">直營店 52.3%</span>
            <span className="text-[#70665C]">加盟店 47.7%</span>
          </div>
          <div className="flex h-3 overflow-hidden bg-[#E4DFD8]">
            <div className="bg-[#332015]" style={{ width: '52.3%' }} />
            <div className="bg-[#B8A898]" style={{ width: '47.7%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function PestelSocialContent({
  socialIdx,
  setSocialIdx,
  carouselMode,
}: {
  socialIdx: number;
  setSocialIdx: (n: number | ((p: number) => number)) => void;
  carouselMode: boolean;
}) {
  if (!carouselMode) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTER_1_3_ITEMS.map((item) => (
            <div
              key={item.number}
              className={`bg-[#FAF8F5] border border-[#E4DFD8] p-5 ${
                item.number === 5 ? 'md:col-span-2' : ''
              }`}
            >
              <h4 className="font-serif text-base font-bold text-[#332015] mb-2">
                {item.title}：
              </h4>
              <p className="text-sm leading-[1.8] text-[#2D2722]">{item.body}</p>
              {item.number === 2 && <CoffeeChannelsChart />}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const current = CHAPTER_1_3_ITEMS[socialIdx];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="社會文化趨勢卡片">
        {CHAPTER_1_3_ITEMS.map((item, idx) => (
          <button
            key={item.number}
            type="button"
            role="tab"
            aria-selected={idx === socialIdx}
            onClick={() => setSocialIdx(idx)}
            className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
              idx === socialIdx
                ? 'bg-[#332015] text-white border-[#332015]'
                : 'bg-[#FAF8F5] text-[#4A423B] border-[#E4DFD8] hover:border-[#7D4E24]'
            }`}
          >
            {item.title.slice(0, 6)}…
          </button>
        ))}
      </div>

      <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-6">
        <h4 className="font-serif text-lg font-bold text-[#332015] mb-3">
          {current.title}：
        </h4>
        <p className="text-[15px] leading-[1.85] text-[#2D2722]">{current.body}</p>
        {current.number === 2 && <CoffeeChannelsChart />}
      </div>

      <CarouselControls
        current={socialIdx}
        total={CHAPTER_1_3_ITEMS.length}
        onPrev={() => setSocialIdx((p) => (p - 1 + CHAPTER_1_3_ITEMS.length) % CHAPTER_1_3_ITEMS.length)}
        onNext={() => setSocialIdx((p) => (p + 1) % CHAPTER_1_3_ITEMS.length)}
        onSelect={setSocialIdx}
        labels={CHAPTER_1_3_ITEMS.map((i) => i.title)}
        prevLabel="上一則社會趨勢"
        nextLabel="下一則社會趨勢"
      />
    </div>
  );
}

function PestelTechContent() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {CHAPTER_1_4_ITEMS.map((item) => (
        <div key={item.number} className="bg-[#FAF8F5] border border-[#E4DFD8] p-5 flex flex-col">
          <h4 className="font-serif text-base font-bold text-[#332015] mb-2.5 leading-snug">
            {item.title}：
          </h4>
          <p className="text-sm leading-[1.8] text-[#2D2722]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function PestelEnvContent() {
  return (
    <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-6">
      <p className="text-[15px] leading-[1.9] text-[#2D2722]">
        咖啡產業高度依賴農業原料，咖啡豆生產容易受到氣候變遷、極端氣候及產地環境影響，當咖啡主要產區發生乾旱、降雨異常或產量減少時，可能造成國際咖啡豆價格波動，進而影響國內咖啡業者的採購成本。此外，餐飲業涉及一次性包裝、塑膠用品、能源消耗及食品廢棄物等問題，企業逐漸需要重視資源使用效率及永續經營。
      </p>
    </div>
  );
}

function PestelSummaryContent() {
  return (
    <div className="space-y-5">
      <p className="text-sm leading-[1.85] text-[#2D2722]">
        綜合上述分析，台灣咖啡及餐飲產業整體具有良好的市場發展潛力，但同時面臨外部環境帶來的經營挑戰。政治與法律方面，企業須符合食品安全、勞動及環保等法規要求，增加管理與營運成本；經濟方面，雖然咖啡市場持續成長，但食材價格波動、人力短缺及同業競爭也壓縮企業獲利空間；社會文化方面，消費者需求逐漸多元，除了價格與便利性，也更加重視產品品質、品牌體驗及永續理念；科技方面，數位化與人工智慧的發展有助於提升營運效率及顧客管理能力；環境方面，氣候變遷可能影響咖啡原料供應與採購成本，環保意識提升也促使企業調整經營方式。
      </p>

      <div className="font-serif text-sm font-bold text-[#1C1714]">{TABLE_1_3.title}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {TABLE_1_3.rows.map((row) => (
          <div key={row.dimension} className="bg-[#FAF8F5] border border-[#E4DFD8] p-4">
            <div className="font-serif text-sm font-bold text-[#332015] pb-2 mb-2 border-b border-[#E4DFD8]">
              {row.dimension}
            </div>
            <div className="text-xs text-[#70665C] mb-1">主要變化</div>
            <div className="text-sm text-[#1C1714] mb-2.5">{row.changes}</div>
            <div className="text-xs text-[#70665C] mb-1">對產業的影響</div>
            <div className="text-sm font-medium text-[#7D4E24]">{row.impact}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

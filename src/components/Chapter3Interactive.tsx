import { useState } from 'react';
import {
  CHAPTER_3_1_PHASES,
  CHAPTER_3_1_STORE_STAGES,
  TABLE_3_1,
  TABLE_3_2,
  TABLE_3_3,
} from '../data/reportData';
import { AnnualFinancialChart, HalfYearFinancialChart } from './ReportCharts';
import { CarouselControls, ViewModeToggle } from './CarouselControls';

type FinancialView = 'both' | 'annual' | 'half';

export function Chapter3Interactive() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [showAllPhases, setShowAllPhases] = useState(false);
  const [brandPage, setBrandPage] = useState(0);
  const [brandView, setBrandView] = useState<'grid' | 'carousel'>('grid');
  const [finView, setFinView] = useState<FinancialView>('both');

  const brandsPerPage = 4;
  const totalBrandPages = Math.ceil(TABLE_3_1.rows.length / brandsPerPage);
  const pagedBrands = TABLE_3_1.rows.slice(
    brandPage * brandsPerPage,
    brandPage * brandsPerPage + brandsPerPage
  );

  return (
    <section id="chapter-3" className="scroll-mt-24">
      <div className="pb-5 border-b-2 border-[#332015] mb-6">
        <div className="text-xs font-medium tracking-[0.14em] text-[#7D4E24] mb-1.5">
          INTERNAL ANALYSIS & FINANCIALS
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1714]">
          第三章 內部環境分析
        </h1>
      </div>

      <p className="text-[15px] leading-[1.8] text-[#4A423B] max-w-3xl mb-10">
        本章從企業資源、組織能力、品牌競爭力、財務表現及營運條件等面向，分析路易莎目前的內部環境，並於最後整理企業現行策略的具體內容。
      </p>

      {/* 3.1 */}
      <div id="sec-3-1" className="scroll-mt-24 space-y-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#E4DFD8]">
          <h3 className="font-serif text-xl font-bold text-[#1C1714]">3.1 企業基本概況</h3>
          <span className="text-xs text-[#70665C]">創立於2006年 · 2026年為成立20週年</span>
        </div>

        <p className="text-[15px] leading-[1.85] text-[#2D2722]">
          路易莎咖啡成立於2006年，為台灣本土連鎖咖啡品牌，主要經營咖啡飲品、烘焙商品及餐飲服務。隨著企業發展，路易莎逐漸由單一咖啡品牌延伸為多品牌餐飲集團，業務範圍涵蓋咖啡、早午餐、正餐、火鍋及其他餐飲服務。2026年為路易莎成立20週年，集團已逐漸形成跨品牌及多元餐飲業態的經營架構。
        </p>

        {/* Horizontal Store Format Evolution Timeline */}
        <div className="bg-white border border-[#E4DFD8] p-6">
          <div className="text-xs font-medium text-[#70665C] mb-4">門市發展三階段</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div
              className="hidden md:block absolute top-3 left-0 right-0 h-[1px] bg-[#D8D0C6]"
              aria-hidden="true"
            />
            {CHAPTER_3_1_STORE_STAGES.map((stage) => (
              <div key={stage.period} className="relative pt-1 md:pt-7">
                <div
                  className="hidden md:block absolute top-[9px] left-0 w-2.5 h-2.5 bg-[#332015]"
                  aria-hidden="true"
                />
                <div className="font-mono text-xs font-semibold text-[#7D4E24] mb-1">
                  {stage.period}
                </div>
                <div className="text-sm font-medium text-[#1C1714] leading-relaxed">
                  {stage.desc}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#70665C] mt-4 pt-3 border-t border-[#EAE5DC]">
            原文敘述：門市發展可分為三階段：2006–2015年以小坪數外帶店為主；2015–2017年發展中型內用門市，增加座位及插座；2017年至今發展結合地方特色的生活型門市。
          </p>
        </div>

        {/* 2021–2026 Corporate Strategy Stage Carousel */}
        <div className="bg-white border border-[#E4DFD8] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <div className="text-xs font-medium text-[#70665C] mb-1">
                從2021年至2026年的發展來看，路易莎的企業經營可以分成三個階段：
              </div>
            </div>
            <ViewModeToggle
              expanded={showAllPhases}
              onToggle={() => setShowAllPhases((v) => !v)}
              compactLabel="返回階段輪播"
              expandedLabel="展開三階段全文"
            />
          </div>

          {!showAllPhases ? (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2" role="tablist">
                {CHAPTER_3_1_PHASES.map((phase, idx) => (
                  <button
                    key={phase.title}
                    type="button"
                    role="tab"
                    aria-selected={idx === phaseIdx}
                    onClick={() => setPhaseIdx(idx)}
                    className={`p-3 text-left border transition-colors ${
                      idx === phaseIdx
                        ? 'bg-[#332015] text-white border-[#332015]'
                        : 'bg-[#FAF8F5] text-[#4A423B] border-[#E4DFD8] hover:border-[#7D4E24]'
                    }`}
                  >
                    <div
                      className={`font-mono text-[11px] font-semibold mb-1 ${
                        idx === phaseIdx ? 'text-[#E3C6A4]' : 'text-[#7D4E24]'
                      }`}
                    >
                      {idx === 0 ? '2021–2022年' : idx === 1 ? '2023–2024年' : '2025–2026年'}
                    </div>
                    <div className="text-xs font-semibold leading-snug">
                      {idx === 0
                        ? '第一階段：鞏固與擴大規模'
                        : idx === 1
                          ? '第二階段：轉向多元化發展'
                          : '第三階段：多品牌與數位轉型'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-6">
                <h4 className="font-serif text-lg font-bold text-[#332015] mb-3">
                  {CHAPTER_3_1_PHASES[phaseIdx].title}
                </h4>
                <p className="text-[15px] leading-[1.85] text-[#2D2722]">
                  {CHAPTER_3_1_PHASES[phaseIdx].body}
                </p>
              </div>

              <CarouselControls
                current={phaseIdx}
                total={CHAPTER_3_1_PHASES.length}
                onPrev={() =>
                  setPhaseIdx((p) => (p - 1 + CHAPTER_3_1_PHASES.length) % CHAPTER_3_1_PHASES.length)
                }
                onNext={() => setPhaseIdx((p) => (p + 1) % CHAPTER_3_1_PHASES.length)}
                onSelect={setPhaseIdx}
                labels={['第一階段', '第二階段', '第三階段']}
                prevLabel="上一階段"
                nextLabel="下一階段"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {CHAPTER_3_1_PHASES.map((phase) => (
                <div key={phase.title} className="bg-[#FAF8F5] border border-[#E4DFD8] p-5">
                  <h4 className="font-serif text-base font-bold text-[#332015] mb-2">
                    {phase.title}
                  </h4>
                  <p className="text-sm leading-[1.85] text-[#2D2722]">{phase.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Key Operational Assets & Infrastructure Strip (exact verbatim paragraph) */}
        <div className="bg-[#F4F1EC] border border-[#E4DFD8] p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="text-xs text-[#70665C] mb-1">中央工廠（至2026年3月）</div>
              <div className="font-mono text-2xl font-semibold text-[#332015] tabular-nums">10座</div>
              <div className="text-xs text-[#4A423B] mt-0.5">含6座蛋糕及麵包廠</div>
            </div>
            <div>
              <div className="text-xs text-[#70665C] mb-1">直營與加盟門市（2026年7月）</div>
              <div className="font-mono text-2xl font-semibold text-[#332015] tabular-nums">約550家</div>
              <div className="text-xs text-[#4A423B] mt-0.5">約220間直營店 · 約330間加盟店</div>
            </div>
            <div>
              <div className="text-xs text-[#70665C] mb-1">AI 餐飲平台建置投入</div>
              <div className="font-mono text-2xl font-semibold text-[#332015] tabular-nums">7,000–8,000萬元</div>
              <div className="text-xs text-[#4A423B] mt-0.5">整合 ERP、POS、庫存及營運系統</div>
            </div>
          </div>
        </div>

        {/* Brand Portfolio Showcase Grid / Carousel (Table 3-1) */}
        <div className="bg-white border border-[#E4DFD8] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h4 className="font-serif text-base font-bold text-[#1C1714]">
              {TABLE_3_1.title}（12項品牌）
            </h4>
            <div className="inline-flex items-center gap-1 p-1 bg-[#F4F1EC] border border-[#E4DFD8]">
              <button
                type="button"
                onClick={() => setBrandView('grid')}
                className={`px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  brandView === 'grid'
                    ? 'bg-white text-[#332015] shadow-xs'
                    : 'text-[#62584E] hover:text-[#1C1714]'
                }`}
              >
                全部總覽
              </button>
              <button
                type="button"
                onClick={() => setBrandView('carousel')}
                className={`px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  brandView === 'carousel'
                    ? 'bg-white text-[#332015] shadow-xs'
                    : 'text-[#62584E] hover:text-[#1C1714]'
                }`}
              >
                輪播瀏覽
              </button>
            </div>
          </div>

          {brandView === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {TABLE_3_1.rows.map((brand) => (
                <div
                  key={brand.name}
                  className="bg-[#FAF8F5] border border-[#E4DFD8] p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-serif text-sm font-bold text-[#1C1714] mb-1.5">
                      {brand.name}
                    </div>
                  </div>
                  <div className="text-xs leading-relaxed text-[#4A423B] pt-2 border-t border-[#EAE5DC]">
                    {brand.type}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pagedBrands.map((brand) => (
                  <div
                    key={brand.name}
                    className="bg-[#FAF8F5] border border-[#E4DFD8] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-serif text-base font-bold text-[#1C1714] mb-2">
                        {brand.name}
                      </div>
                    </div>
                    <div className="text-sm leading-relaxed text-[#4A423B] pt-3 border-t border-[#EAE5DC]">
                      {brand.type}
                    </div>
                  </div>
                ))}
              </div>
              <CarouselControls
                current={brandPage}
                total={totalBrandPages}
                onPrev={() => setBrandPage((p) => (p - 1 + totalBrandPages) % totalBrandPages)}
                onNext={() => setBrandPage((p) => (p + 1) % totalBrandPages)}
                onSelect={setBrandPage}
                labels={['第1組', '第2組', '第3組']}
                prevLabel="上一頁品牌"
                nextLabel="下一頁品牌"
              />
            </div>
          )}
        </div>
      </div>

      {/* 3.2 Financial Performance Cockpit */}
      <div id="sec-3-2" className="scroll-mt-24 mt-14 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#E4DFD8]">
          <h3 className="font-serif text-xl font-bold text-[#1C1714]">3.2 財務與營運表現分析</h3>
          <div
            className="inline-flex items-center gap-1 p-1 bg-[#F4F1EC] border border-[#E4DFD8]"
            role="tablist"
            aria-label="切換財務比較區間"
          >
            {[
              { key: 'both', label: '雙表並列總覽' },
              { key: 'annual', label: '2024–2025 年度' },
              { key: 'half', label: '2025–2026 上半年' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={finView === tab.key}
                onClick={() => setFinView(tab.key as FinancialView)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  finView === tab.key
                    ? 'bg-white text-[#332015] shadow-xs'
                    : 'text-[#62584E] hover:text-[#1C1714]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[15px] leading-[1.85] text-[#2D2722]">
          本節以2025年度及2026年上半年資料進行比較，檢視路易莎的營運規模、成本結構及獲利能力。
        </p>

        {/* Annual Card */}
        {(finView === 'both' || finView === 'annual') && (
          <div className="bg-white border border-[#E4DFD8] p-6 space-y-5">
            <h4 className="font-serif text-base font-bold text-[#1C1714] pb-2 border-b border-[#EAE5DC]">
              {TABLE_3_2.title}
            </h4>
            <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-6 items-start">
              <AnnualFinancialChart />
              <div className="space-y-3">
                <div className="overflow-x-auto border border-[#E4DFD8]">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#332015] text-white">
                        <th className="py-2.5 px-3.5 text-left font-medium">{TABLE_3_2.headers[0]}</th>
                        <th className="py-2.5 px-3.5 text-right font-medium">{TABLE_3_2.headers[1]}</th>
                        <th className="py-2.5 px-3.5 text-right font-medium">{TABLE_3_2.headers[2]}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TABLE_3_2.rows.map((row, idx) => (
                        <tr
                          key={row.item}
                          className={`border-b border-[#E4DFD8] last:border-b-0 ${
                            idx % 2 === 1 ? 'bg-[#FAF8F5]' : 'bg-white'
                          }`}
                        >
                          <td className="py-2.5 px-3.5 font-medium text-[#1C1714]">{row.item}</td>
                          <td className="py-2.5 px-3.5 text-right font-mono tabular-nums text-[#4A423B]">
                            {row.y2024}
                          </td>
                          <td className="py-2.5 px-3.5 text-right font-mono tabular-nums font-medium text-[#1C1714]">
                            {row.y2025}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs leading-relaxed text-[#70665C]">{TABLE_3_2.source}</p>
              </div>
            </div>
            <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-4 text-sm leading-[1.8] text-[#2D2722]">
              {TABLE_3_2.analysis}
            </div>
          </div>
        )}

        {/* Half-Year Card */}
        {(finView === 'both' || finView === 'half') && (
          <div className="bg-white border border-[#E4DFD8] p-6 space-y-5">
            <h4 className="font-serif text-base font-bold text-[#1C1714] pb-2 border-b border-[#EAE5DC]">
              {TABLE_3_3.title}
            </h4>
            <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-6 items-start">
              <HalfYearFinancialChart />
              <div className="space-y-3">
                <div className="overflow-x-auto border border-[#E4DFD8]">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#332015] text-white">
                        <th className="py-2.5 px-3.5 text-left font-medium">{TABLE_3_3.headers[0]}</th>
                        <th className="py-2.5 px-3.5 text-right font-medium">{TABLE_3_3.headers[1]}</th>
                        <th className="py-2.5 px-3.5 text-right font-medium">{TABLE_3_3.headers[2]}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TABLE_3_3.rows.map((row, idx) => (
                        <tr
                          key={row.item}
                          className={`border-b border-[#E4DFD8] last:border-b-0 ${
                            idx % 2 === 1 ? 'bg-[#FAF8F5]' : 'bg-white'
                          }`}
                        >
                          <td className="py-2.5 px-3.5 font-medium text-[#1C1714]">{row.item}</td>
                          <td className="py-2.5 px-3.5 text-right font-mono tabular-nums text-[#4A423B]">
                            {row.h1_2025}
                          </td>
                          <td className="py-2.5 px-3.5 text-right font-mono tabular-nums font-medium text-[#1C1714]">
                            {row.h1_2026}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs leading-relaxed text-[#70665C]">{TABLE_3_3.source}</p>
              </div>
            </div>
            <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-4 text-sm leading-[1.8] text-[#2D2722]">
              {TABLE_3_3.analysis}
            </div>
          </div>
        )}
      </div>

      {/* 3.3 */}
      <div id="sec-3-3" className="scroll-mt-24 mt-10 bg-[#F4F1EC] border border-[#E4DFD8] p-6">
        <h3 className="font-serif text-lg font-bold text-[#332015] mb-2">3.3 內部環境分析小結</h3>
        <p className="text-[15px] leading-[1.85] text-[#2D2722]">
          路易莎具有品牌知名度、門市規模、連鎖經營經驗及供應鏈資源等優勢，但從財務資料來看，營收成長之際營業費用增加及營業利益下降，反映經營規模與獲利能力之間仍存在需要進一步觀察的差距。
        </p>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { CHAPTER_4_MEASURES, TABLE_5_3 } from '../data/reportData';
import { CarouselControls } from './CarouselControls';

export function Chapter4Interactive() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CHAPTER_4_MEASURES[activeIdx];

  return (
    <section id="chapter-5" className="scroll-mt-24">
      <div className="pb-5 border-b-2 border-[#332015] mb-6">
        <div className="text-xs font-medium tracking-[0.14em] text-[#7D4E24] mb-1.5">
          STRATEGIC ISSUES & ACTIONS
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1714]">
          第五章 目前的策略問題分析與改善措施
        </h1>
      </div>

      <p className="text-[15px] leading-[1.85] text-[#4A423B] max-w-3xl mb-10">
        承接第四章 SWOT 與 TOWS 所歸納的策略方向，本章進一步檢視路易莎目前採取的策略在實際執行時所面臨的問題、是否衍生新的經營挑戰，以及管理層為此推動的具體改善措施與其策略對應情形。
      </p>

      {/* 5.1 Problem Diagnosis & 5 Measures */}
      <div id="sec-5-1" className="scroll-mt-24">
        <h3 className="font-serif text-xl font-bold text-[#1C1714] pb-2 border-b border-[#E4DFD8] mb-5">
          5.1 現行策略問題診斷與五項改善措施
        </h3>

        {/* Strategic Problem Diagnosis Card */}
        <div className="bg-[#332015] text-white p-6 md:p-7">
        <div className="text-xs tracking-wider text-[#E3C6A4] mb-2">
          問題診斷 · 2026年10月9日經理人月刊轉載之商業周刊專訪
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="border border-white/20 bg-white/5 p-4">
            <div className="font-serif text-lg font-bold">「展店速度過快」</div>
          </div>
          <div className="border border-white/20 bg-white/5 p-4">
            <div className="font-serif text-lg font-bold">「過度仰賴外部經理人」</div>
          </div>
        </div>
        <p className="text-sm leading-[1.85] text-[#EFE9E2]">
          根據2026年10月9日《經理人月刊》轉載之《商業周刊》專訪，董事長黃銘賢坦言，過去經營策略犯下展店速度過快及過度仰賴外部經理人兩項錯誤。過去一年新增約50家直營店，並投入約20億元購置不動產、建置自動化中央工廠及更換ERP系統，導致營業費用增加及組織管理壓力升高。因此，管理層自2026年下半年起調整多品牌發展策略，將經營重心由追求營收規模轉向提升獲利能力，並透過五項改善措施優化營運效率、成本結構及組織管理：
        </p>
      </div>

      <div className="flex justify-center py-3 text-[#7D4E24]" aria-hidden="true">
        <ArrowDown className="w-5 h-5" />
      </div>

      {/* Interactive 5-Measure Carousel + All-Steps Selector */}
      <div className="bg-white border border-[#E4DFD8] p-6 space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2" role="tablist">
          {CHAPTER_4_MEASURES.map((m, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={m.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`p-3.5 text-left border transition-colors ${
                  isActive
                    ? 'bg-[#332015] text-white border-[#332015]'
                    : 'bg-[#FAF8F5] text-[#1C1714] border-[#E4DFD8] hover:border-[#7D4E24]'
                }`}
              >
                <div className="text-xs font-semibold leading-snug">
                  {m.title.replace('：', '')}
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-6">
          <h3 className="font-serif text-xl font-bold text-[#332015] mb-3">
            {current.title}
          </h3>
          <p className="text-[15px] leading-[1.85] text-[#2D2722]">{current.body}</p>
        </div>

        <CarouselControls
          current={activeIdx}
          total={CHAPTER_4_MEASURES.length}
          onPrev={() =>
            setActiveIdx((p) => (p - 1 + CHAPTER_4_MEASURES.length) % CHAPTER_4_MEASURES.length)
          }
          onNext={() => setActiveIdx((p) => (p + 1) % CHAPTER_4_MEASURES.length)}
          onSelect={setActiveIdx}
          labels={CHAPTER_4_MEASURES.map((m) => `措施 ${m.number}`)}
          prevLabel="上一項措施"
          nextLabel="下一項措施"
        />

        {/* Quick complete list below for zero-click full reading */}
        <div className="pt-5 border-t border-[#EAE5DC]">
          <div className="text-xs font-medium text-[#70665C] mb-3">五項改善措施完整一覽</div>
          <ul className="divide-y divide-[#EAE5DC] text-sm">
            {CHAPTER_4_MEASURES.map((m, idx) => (
              <li
                key={m.number}
                onClick={() => setActiveIdx(idx)}
                className={`py-3 cursor-pointer transition-colors px-2 -mx-2 ${
                  idx === activeIdx ? 'bg-[#FAF8F5]' : 'hover:bg-[#FAF8F5]/70'
                }`}
              >
                <p className="leading-relaxed text-[#2D2722]">
                  <span className="font-semibold text-[#1C1714]">{m.title}</span>
                  {m.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </div>

      {/* 5.2 Action-to-Strategy Correspondence Flow */}
      <div id="sec-5-2" className="scroll-mt-24 mt-14 space-y-5">
        <h3 className="font-serif text-xl font-bold text-[#1C1714] pb-2 border-b border-[#E4DFD8]">
          5.2 TOWS 策略與管理層五項改善措施對應說明
        </h3>
        <p className="text-[15px] leading-[1.85] text-[#2D2722]">
          為檢視路易莎實際採取的調整行動是否回應第四章所歸納的策略方向，本節將上述管理層五項改善措施，對應至表4-2中最相關的 TOWS 策略項目：
        </p>

        <div className="font-serif text-base font-bold text-[#1C1714]">{TABLE_5_3.title}</div>

        <div className="space-y-3">
          {TABLE_5_3.rows.map((row, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E4DFD8] p-5 grid grid-cols-1 lg:grid-cols-[1.05fr_24px_150px_1.1fr] gap-4 items-start"
            >
              <div>
                <div className="text-[11px] font-medium text-[#70665C] mb-1">改善措施項目</div>
                <p className="text-sm font-medium leading-[1.75] text-[#1C1714]">{row.item}</p>
              </div>
              <div className="hidden lg:flex items-center justify-center pt-6 text-[#7D4E24]" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </div>
              <div className="lg:pt-1">
                <div className="text-[11px] font-medium text-[#70665C] mb-1">對應策略編號</div>
                <div className="font-mono text-xs font-bold text-[#7D4E24] bg-[#F4F1EC] border border-[#E4DFD8] px-2.5 py-1.5 inline-block">
                  {row.code}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#70665C] mb-1">TOWS 具體策略敘述</div>
                <p className="text-sm leading-[1.75] text-[#2D2722]">{row.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

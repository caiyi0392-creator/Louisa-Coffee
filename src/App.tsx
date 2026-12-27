/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  FileText,
  Home,
  Menu,
  X,
} from 'lucide-react';
import { HERO_SNAPSHOTS, PDF_ASSET_URL, REPORT_META } from './data/reportData';
import { Chapter1Interactive } from './components/Chapter1Interactive';
import { Chapter2Interactive } from './components/Chapter2Interactive';
import { Chapter3Interactive } from './components/Chapter3Interactive';
import { Chapter4Interactive } from './components/Chapter4Interactive';
import { Chapter5Interactive } from './components/Chapter5Interactive';
import { ReferencesSection } from './components/ReferencesSection';

type PageRoute =
  | 'home'
  | 'pestel'
  | 'five-forces'
  | 'internal'
  | 'strategies'
  | 'swot-tows'
  | 'references';

interface PageDef {
  key: Exclude<PageRoute, 'home'>;
  hash: string;
  code: string;
  navLabel: string;
  fullTitle: string;
  subtitle: string;
}

const PAGES: PageDef[] = [
  {
    key: 'pestel',
    hash: '#/pestel',
    code: '01',
    navLabel: '總體環境分析',
    fullTitle: '總體環境分析',
    subtitle: '採用 PESTEL 架構，涵蓋政治與法律、經濟、社會、科技、環境及小結（表1-1 至 表1-3）',
  },
  {
    key: 'five-forces',
    hash: '#/five-forces',
    code: '02',
    navLabel: '產業分析',
    fullTitle: '產業分析',
    subtitle: '採用波特五力分析架構，剖析五大競爭力量與替代品威脅（表2-1 至 表2-2）',
  },
  {
    key: 'internal',
    hash: '#/internal',
    code: '03',
    navLabel: '內部環境分析',
    fullTitle: '內部環境分析',
    subtitle: '企業發展階段、12項旗下品牌組合及2024–2026年財務表現比較（表3-1 至 表3-3）',
  },
  {
    key: 'swot-tows',
    hash: '#/swot-tows',
    code: '04',
    navLabel: 'SWOT / TOWS',
    fullTitle: 'SWOT / TOWS',
    subtitle: '整合前文內外部環境，重整 SWOT 矩陣與 TOWS 交叉策略（表4-1 至 表4-2）',
  },
  {
    key: 'strategies',
    hash: '#/strategies',
    code: '05',
    navLabel: '目前的策略問題分析與改善措施',
    fullTitle: '目前的策略問題分析與改善措施',
    subtitle: '檢討兩大關鍵錯誤、管理層五項改善措施及其與 TOWS 策略對應說明（表5-1）',
  },
  {
    key: 'references',
    hash: '#/references',
    code: 'REF',
    navLabel: '參考文獻索引',
    fullTitle: '參考文獻與公開資料',
    subtitle: '網路文獻、公司年報／政府統計／媒體資料與 YouTube 影音資料完整索引',
  },
];

function parseRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#\/?/, '').split('?')[0];
  if (clean === 'pestel') return 'pestel';
  if (clean === 'five-forces') return 'five-forces';
  if (clean === 'internal') return 'internal';
  if (clean === 'strategies') return 'strategies';
  if (clean === 'swot-tows') return 'swot-tows';
  if (clean === 'references') return 'references';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRoute(window.location.hash));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (target: PageRoute) => {
    const nextHash = target === 'home' ? '#/' : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(target);
    setMobileMenuOpen(false);
  };

  const currentIdx = PAGES.findIndex((p) => p.key === route);
  const currentPage = currentIdx >= 0 ? PAGES[currentIdx] : null;
  const prevPage = currentIdx > 0 ? PAGES[currentIdx - 1] : null;
  const nextPage = currentIdx >= 0 && currentIdx < PAGES.length - 1 ? PAGES[currentIdx + 1] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1C1714] flex flex-col">
      {/* Persistent Top Navigation Bar with 6 Distinct Functional Page Buttons */}
      <header className="sticky top-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-xs border-b border-[#E4DFD8]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
            className="font-serif text-base xl:text-lg font-bold tracking-tight text-[#332015] whitespace-nowrap shrink-0"
          >
            {REPORT_META.title}
          </a>

          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
            aria-label="主導覽列"
          >
            {PAGES.map((page) => {
              const isActive = route === page.key;
              return (
                <button
                  key={page.key}
                  type="button"
                  onClick={() => navigate(page.key)}
                  className={`px-2.5 xl:px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors border ${
                    isActive
                      ? 'bg-[#332015] text-white border-[#332015]'
                      : 'bg-transparent text-[#4A423B] border-transparent hover:text-[#332015] hover:bg-[#F4F1EC]'
                  }`}
                >
                  {page.key === 'strategies' ? '策略問題與改善' : page.navLabel}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PDF_ASSET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#332015] hover:bg-[#24160E] transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>檢視原檔 PDF</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? '關閉導覽選單' : '開啟導覽選單'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[#D8D0C6] bg-white text-[#332015]"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav
            className="lg:hidden border-t border-[#E4DFD8] bg-white px-4 py-3 space-y-1.5"
            aria-label="行動版主導覽列"
          >
            <button
              type="button"
              onClick={() => navigate('home')}
              className={`w-full text-left px-3 py-2 text-sm font-medium flex items-center gap-2 ${
                route === 'home' ? 'bg-[#332015] text-white' : 'text-[#2D2722] hover:bg-[#F4F1EC]'
              }`}
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>首頁總覽</span>
            </button>
            {PAGES.map((page) => (
              <button
                key={page.key}
                type="button"
                onClick={() => navigate(page.key)}
                className={`w-full text-left px-3 py-2 text-sm font-medium ${
                  route === page.key
                    ? 'bg-[#332015] text-white'
                    : 'text-[#2D2722] hover:bg-[#F4F1EC]'
                }`}
              >
                <span>{page.navLabel}</span>
              </button>
            ))}
            <a
              href={PDF_ASSET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden mt-2 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-white bg-[#332015]"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>檢視原檔 PDF</span>
            </a>
          </nav>
        )}
      </header>

      {/* Main Content Switching Between Homepage and 6 Standalone Pages */}
      {route === 'home' ? (
        <main className="flex-1">
          {/* Executive Hero */}
          <section className="bg-[#241710] text-white border-b border-[#3D2B20]">
            <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 md:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-end">
                <div>
                  <div className="text-xs font-semibold tracking-[0.16em] text-[#E3C6A4] mb-3">
                    {REPORT_META.kicker}
                  </div>
                  <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-balance">
                    {REPORT_META.title}
                  </h1>
                  <p className="font-serif text-xl sm:text-2xl text-[#E9E2DA] mt-3">
                    {REPORT_META.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 text-sm text-[#CFC5BA]">
                    <div>
                      <span className="text-white font-medium">{REPORT_META.baseDateLabel}：</span>
                      <span className="tabular-nums">{REPORT_META.baseDate}</span>
                    </div>
                    <span className="text-[#6E594B] hidden sm:inline" aria-hidden="true">
                      |
                    </span>
                    <div>
                      <span className="text-white font-medium">{REPORT_META.subjectLabel}：</span>
                      <span>{REPORT_META.subject}</span>
                    </div>
                  </div>
                </div>

                <div className="border border-white/15 bg-white/[0.04] p-6">
                  <div className="font-serif text-sm font-bold text-[#E3C6A4] mb-2.5">
                    {REPORT_META.overviewTitle}
                  </div>
                  <p className="text-sm leading-[1.85] text-[#EDE7DF]">
                    {REPORT_META.overviewBody}
                  </p>
                </div>
              </div>

              {/* Verbatim PDF Data Snapshot Strip */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px bg-white/15 border border-white/15 mt-10">
                {HERO_SNAPSHOTS.map((stat) => (
                  <div key={stat.label} className="bg-[#2B1C14] p-4 md:p-5">
                    <div className="text-[11px] text-[#CFC5BA] leading-snug mb-2">
                      {stat.label}
                    </div>
                    <div className="font-mono text-xl md:text-2xl font-semibold text-white tabular-nums">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-[#E3C6A4] mt-1">{stat.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6 Standalone Chapter Portal Cards (NO PESTEL / Five Forces sub-buttons here) */}
          <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-14 md:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-8 border-b border-[#D8D0C6]">
              <div>
                <div className="text-xs font-medium tracking-[0.14em] text-[#7D4E24] mb-1">
                  REPORT NAVIGATION
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1C1714]">
                  報告獨立章節導覽
                </h2>
              </div>
              <p className="text-xs text-[#70665C]">
                點擊以下六個獨立按鈕進入對應專頁瀏覽完整分析與圖表
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PAGES.map((page) => (
                <button
                  key={page.key}
                  type="button"
                  onClick={() => navigate(page.key)}
                  className="group text-left bg-white border border-[#E4DFD8] hover:border-[#332015] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <h3 className="font-serif text-xl font-bold text-[#1C1714] group-hover:text-[#332015] leading-snug">
                        {page.fullTitle}
                      </h3>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 mt-1.5 text-[#A4988C] group-hover:text-[#332015] group-hover:translate-x-1 transition-all"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm leading-[1.75] text-[#4A423B]">{page.subtitle}</p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-[#EAE5DC] text-xs font-semibold text-[#7D4E24] group-hover:text-[#332015]">
                    進入專頁
                  </div>
                </button>
              ))}
            </div>
          </section>
        </main>
      ) : (
        <main className="flex-1 max-w-[1400px] w-full mx-auto px-5 md:px-10 py-8 md:py-12">
          {/* Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 text-xs text-[#70665C]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="inline-flex items-center gap-1 hover:text-[#332015] transition-colors"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>首頁總覽</span>
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#1C1714] font-medium">{currentPage?.fullTitle}</span>
            </div>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-1 text-[#7D4E24] hover:text-[#332015] transition-colors font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>返回首頁</span>
            </button>
          </div>

          {/* Standalone Page Content */}
          {route === 'pestel' && <Chapter1Interactive />}
          {route === 'five-forces' && <Chapter2Interactive />}
          {route === 'internal' && <Chapter3Interactive />}
          {route === 'strategies' && <Chapter4Interactive />}
          {route === 'swot-tows' && <Chapter5Interactive />}
          {route === 'references' && <ReferencesSection />}

          {/* Previous / Next Standalone Page Navigator */}
          <div className="mt-14 pt-8 border-t border-[#C9C0B4] grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevPage ? (
              <button
                type="button"
                onClick={() => navigate(prevPage.key)}
                className="text-left p-5 bg-white border border-[#E4DFD8] hover:border-[#332015] transition-colors flex flex-col gap-1"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#70665C]">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>上一頁</span>
                </span>
                <span className="font-serif text-base font-bold text-[#1C1714]">
                  {prevPage.fullTitle}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('home')}
                className="text-left p-5 bg-white border border-[#E4DFD8] hover:border-[#332015] transition-colors flex flex-col gap-1"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#70665C]">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>返回首頁</span>
                </span>
                <span className="font-serif text-base font-bold text-[#1C1714]">
                  報告總覽與章節入口
                </span>
              </button>
            )}

            {nextPage ? (
              <button
                type="button"
                onClick={() => navigate(nextPage.key)}
                className="text-right p-5 bg-white border border-[#E4DFD8] hover:border-[#332015] transition-colors flex flex-col items-end gap-1"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#70665C]">
                  <span>下一頁</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-serif text-base font-bold text-[#1C1714]">
                  {nextPage.fullTitle}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('home')}
                className="text-right p-5 bg-white border border-[#E4DFD8] hover:border-[#332015] transition-colors flex flex-col items-end gap-1"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#70665C]">
                  <span>返回首頁</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-serif text-base font-bold text-[#1C1714]">
                  報告總覽與章節入口
                </span>
              </button>
            )}
          </div>
        </main>
      )}

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-[#E4DFD8] mt-auto">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#70665C]">
          <div>路易莎咖啡（2758）2021–2026年企業策略分析報告</div>
          <div className="flex items-center gap-3">
            <span>報告日：2026年12月30日</span>
            <span aria-hidden="true">·</span>
            <a
              href={PDF_ASSET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7D4E24] hover:text-[#332015] underline underline-offset-2"
            >
              檢視原始 PDF（共14頁）
            </a>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="回到頂端"
          className="fixed bottom-6 right-6 z-30 w-10 h-10 bg-[#332015] text-white flex items-center justify-center shadow-sm hover:bg-[#24160E] transition-colors"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

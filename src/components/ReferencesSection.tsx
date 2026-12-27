import { useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import {
  REFERENCES_SECTION_1,
  REFERENCES_SECTION_2,
  REFERENCES_SECTION_3,
  type ReferenceItem,
} from '../data/reportData';

type RefFilter = 'all' | 'sec1' | 'sec2' | 'sec3';

function ReferenceGroup({
  id,
  heading,
  items,
}: {
  id: string;
  heading: string;
  items: ReferenceItem[];
}) {
  if (items.length === 0) return null;
  return (
    <div id={id} className="scroll-mt-24">
      <div className="flex items-baseline justify-between gap-2 pb-2 mb-4 border-b border-[#E4DFD8]">
        <h3 className="font-serif text-lg font-bold text-[#1C1714]">{heading}</h3>
        <span className="font-mono text-xs text-[#70665C]">{items.length} 筆</span>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((ref) => (
          <li
            key={`${id}-${ref.number}`}
            className="bg-white border border-[#E4DFD8] p-4 text-xs leading-relaxed text-[#2D2722]"
          >
            <div className="min-w-0 space-y-1.5">
              <div className="text-[13px] leading-[1.65]">{ref.citation}</div>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-1 text-[#7D4E24] hover:text-[#332015] underline decoration-[#C9B39B] hover:decoration-[#332015] underline-offset-2 break-all transition-colors text-[11px]"
              >
                <span>{ref.url}</span>
                <ExternalLink className="w-3 h-3 shrink-0 translate-y-[1px]" aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ReferencesSection() {
  const [filter, setFilter] = useState<RefFilter>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const matchesQuery = (item: ReferenceItem) => {
    if (!normalizedQuery) return true;
    return (
      item.citation.toLowerCase().includes(normalizedQuery) ||
      item.url.toLowerCase().includes(normalizedQuery) ||
      String(item.number) === normalizedQuery
    );
  };

  const filteredSec1 = useMemo(
    () => (filter === 'all' || filter === 'sec1' ? REFERENCES_SECTION_1.filter(matchesQuery) : []),
    [filter, normalizedQuery]
  );
  const filteredSec2 = useMemo(
    () => (filter === 'all' || filter === 'sec2' ? REFERENCES_SECTION_2.filter(matchesQuery) : []),
    [filter, normalizedQuery]
  );
  const filteredSec3 = useMemo(
    () => (filter === 'all' || filter === 'sec3' ? REFERENCES_SECTION_3.filter(matchesQuery) : []),
    [filter, normalizedQuery]
  );

  const totalShown = filteredSec1.length + filteredSec2.length + filteredSec3.length;

  const tabs: { key: RefFilter; label: string }[] = [
    { key: 'all', label: '全部文獻' },
    { key: 'sec1', label: '一、網路文獻（7）' },
    { key: 'sec2', label: '二、年報統計與媒體（49）' },
    { key: 'sec3', label: '三、YouTube 影音（8）' },
  ];

  return (
    <section id="references" className="scroll-mt-24">
      <div className="mb-6 pb-5 border-b-2 border-[#332015]">
        <div className="text-xs font-medium tracking-[0.14em] text-[#7D4E24] mb-1.5">
          REFERENCES & PUBLIC SOURCES
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1714]">
          參考文獻與公開資料
        </h1>
      </div>

      {/* Interactive Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-8">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F1EC] border border-[#E4DFD8]"
          role="tablist"
          aria-label="篩選參考文獻分類"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                filter === tab.key
                  ? 'bg-white text-[#332015] shadow-xs'
                  : 'text-[#62584E] hover:text-[#1C1714]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <Search
            className="w-3.5 h-3.5 text-[#70665C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋標題、機構或網址..."
            aria-label="搜尋參考文獻"
            className="w-full pl-8 pr-8 py-2 text-xs bg-white border border-[#D8D0C6] text-[#1C1714] placeholder:text-[#8E847A] focus:border-[#7D4E24] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="清除搜尋"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#70665C] hover:text-[#1C1714]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {totalShown === 0 ? (
        <div className="py-12 text-center bg-white border border-[#E4DFD8]">
          <p className="text-sm text-[#4A423B] mb-3">找不到符合「{query}」的文獻項目。</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="px-4 py-2 text-xs font-medium bg-[#332015] text-white hover:bg-[#24160E] transition-colors"
          >
            重設篩選條件
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          <ReferenceGroup
            id="ref-1"
            heading="一、網路文獻及補充公開資料"
            items={filteredSec1}
          />
          <ReferenceGroup
            id="ref-2"
            heading="二、公司年報、政府統計與媒體資料"
            items={filteredSec2}
          />
          <ReferenceGroup
            id="ref-3"
            heading="三、YouTube 影音資料"
            items={filteredSec3}
          />
        </div>
      )}
    </section>
  );
}

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
  Legend,
} from 'recharts';
import {
  TABLE_1_1,
  TABLE_1_2,
  TABLE_3_2,
  TABLE_3_3,
  CHAPTER_1_3_CHANNELS,
  CHAPTER_2_1_STORE_COUNTS,
} from '../data/reportData';

const COLORS = {
  espresso: '#332015',
  bronze: '#8C5D32',
  sand: '#B8A898',
  stone: '#D6CEC4',
  grid: '#E8E3DC',
  axis: '#5C5248',
};

interface TooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: Record<string, string | number>;
}

function EditorialTooltip({
  active,
  payload,
  label,
  unit = '',
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  unit?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-[#D8D0C6] px-3.5 py-2.5 shadow-sm text-xs text-[#1C1714]">
      {label && <div className="font-semibold mb-1.5 text-[#332015]">{label}</div>}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-[#4A423B]">
              <span
                className="inline-block w-2 h-2 shrink-0"
                style={{ backgroundColor: entry.color || COLORS.espresso }}
                aria-hidden="true"
              />
              {entry.name}
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#1C1714]">
              {typeof entry.value === 'number'
                ? entry.value.toLocaleString('en-US', {
                    minimumFractionDigits: entry.value % 1 === 0 ? 0 : undefined,
                  })
                : entry.value}
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MarketSizeChart() {
  const data = TABLE_1_1.rows.map((r) => ({
    year: r.year,
    規模: r.scale,
    note: r.note,
  }));

  return (
    <div className="bg-white border border-[#E4DFD8] p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div className="text-xs font-medium text-[#70665C]">
          圖示 · 依據表1-1原始數據繪製（單位：新台幣億元）
        </div>
        <div className="flex items-center gap-4 text-xs text-[#70665C]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 bg-[#332015]" aria-hidden="true" />
            資料所列市場規模
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 bg-[#8C5D32]" aria-hidden="true" />
            基準情境預估
          </span>
        </div>
      </div>
      <div className="w-full h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 20, left: 4, bottom: 4 }} barSize={64}>
            <CartesianGrid vertical={false} stroke={COLORS.grid} strokeDasharray="3 3" />
            <XAxis
              dataKey="year"
              tick={{ fill: COLORS.axis, fontSize: 12 }}
              axisLine={{ stroke: COLORS.stone }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 1600]}
              tick={{ fill: COLORS.axis, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v.toLocaleString()}
              width={48}
            />
            <Tooltip
              cursor={{ fill: '#F4F1EC' }}
              content={<EditorialTooltip unit=" 億元" />}
            />
            <Bar dataKey="規模" name="市場規模" radius={[2, 2, 0, 0]}>
              {data.map((entry, idx) => (
                <Cell
                  key={entry.year}
                  fill={idx === 0 ? COLORS.espresso : COLORS.bronze}
                />
              ))}
              <LabelList
                dataKey="規模"
                position="top"
                formatter={(v: unknown) =>
                  typeof v === 'number'
                    ? v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
                    : String(v ?? '')
                }
                style={{
                  fill: COLORS.espresso,
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: 'IBM Plex Mono',
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function OperatingChallengesChart() {
  const data = TABLE_1_2.rows.map((r) => ({
    issue: r.issue,
    業者占比: r.share,
  }));

  return (
    <div className="bg-white border border-[#E4DFD8] p-5 md:p-6">
      <div className="text-xs font-medium text-[#70665C] mb-4">
        圖示 · 依據表1-2原始數據繪製（單位：%）
      </div>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 44, left: 8, bottom: 4 }}
            barSize={20}
          >
            <CartesianGrid horizontal={false} stroke={COLORS.grid} strokeDasharray="3 3" />
            <XAxis
              type="number"
              domain={[0, 80]}
              tick={{ fill: COLORS.axis, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
              axisLine={{ stroke: COLORS.stone }}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <YAxis
              type="category"
              dataKey="issue"
              width={112}
              tick={{ fill: '#1C1714', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip cursor={{ fill: '#F4F1EC' }} content={<EditorialTooltip unit="%" />} />
            <Bar dataKey="業者占比" name="業者占比" radius={[0, 2, 2, 0]}>
              {data.map((_, idx) => (
                <Cell
                  key={idx}
                  fill={idx < 2 ? COLORS.espresso : idx < 4 ? COLORS.bronze : COLORS.sand}
                />
              ))}
              <LabelList
                dataKey="業者占比"
                position="right"
                formatter={(v: unknown) => (typeof v === 'number' ? `${v.toFixed(1)}%` : String(v ?? ''))}
                style={{
                  fill: '#1C1714',
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: 'IBM Plex Mono',
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function CoffeeChannelsChart() {
  return (
    <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-5 mt-3">
      <div className="text-xs font-medium text-[#70665C] mb-3">
        圖示 · 2025年台灣咖啡市場主要通路占比（依據1.3節內文原始數據）
      </div>
      <div className="space-y-3">
        {CHAPTER_1_3_CHANNELS.map((ch, idx) => (
          <div key={ch.name} className="grid grid-cols-[88px_1fr_56px] items-center gap-3">
            <span className="text-sm text-[#1C1714]">{ch.name}</span>
            <div className="h-3 bg-[#E9E4DC] overflow-hidden">
              <div
                className="h-full"
                style={{
                  width: `${(ch.share / 35) * 100}%`,
                  backgroundColor:
                    idx === 0 ? COLORS.espresso : idx === 1 ? COLORS.bronze : COLORS.sand,
                }}
              />
            </div>
            <span className="text-right font-mono text-sm font-semibold tabular-nums text-[#1C1714]">
              {ch.shareText}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StoreCountComparisonChart() {
  return (
    <div className="bg-[#FAF8F5] border border-[#E4DFD8] p-5 mt-4">
      <div className="text-xs font-medium text-[#70665C] mb-3">
        圖示 · 主要連鎖咖啡品牌門市規模（依據2.1節2026年5月市場資料）
      </div>
      <div className="space-y-3">
        {CHAPTER_2_1_STORE_COUNTS.map((item) => (
          <div key={item.brand} className="grid grid-cols-[72px_1fr_76px] items-center gap-3">
            <span className="text-sm font-medium text-[#1C1714]">{item.brand}</span>
            <div className="h-3.5 bg-[#E9E4DC] overflow-hidden">
              <div
                className="h-full"
                style={{
                  width: `${(item.count / 650) * 100}%`,
                  backgroundColor: item.brand === '路易莎' ? COLORS.bronze : COLORS.espresso,
                  opacity: item.brand === '85度C' ? 0.65 : 1,
                }}
              />
            </div>
            <span className="text-right font-mono text-xs font-semibold tabular-nums text-[#1C1714] whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnnualFinancialChart() {
  const [mode, setMode] = useState<'amount' | 'margin'>('amount');

  return (
    <div className="bg-white border border-[#E4DFD8] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="text-xs font-medium text-[#70665C]">
          圖示 · 依據表3-2原始數據繪製（{mode === 'amount' ? '單位：億元' : '單位：%'}）
        </div>
        <div className="inline-flex items-center gap-1 p-1 bg-[#F4F1EC] border border-[#E4DFD8]">
          <button
            type="button"
            onClick={() => setMode('amount')}
            className={`px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'amount'
                ? 'bg-white text-[#332015] shadow-xs'
                : 'text-[#70665C] hover:text-[#1C1714]'
            }`}
          >
            金額（億元）
          </button>
          <button
            type="button"
            onClick={() => setMode('margin')}
            className={`px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'margin'
                ? 'bg-white text-[#332015] shadow-xs'
                : 'text-[#70665C] hover:text-[#1C1714]'
            }`}
          >
            獲利率（%）
          </button>
        </div>
      </div>

      <div className="w-full h-60">
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'amount' ? (
            <BarChart
              data={TABLE_3_2.chartAmounts}
              margin={{ top: 20, right: 20, left: 4, bottom: 4 }}
              barGap={6}
            >
              <CartesianGrid vertical={false} stroke={COLORS.grid} strokeDasharray="3 3" />
              <XAxis
                dataKey="item"
                tick={{ fill: '#1C1714', fontSize: 12 }}
                axisLine={{ stroke: COLORS.stone }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: COLORS.axis, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                axisLine={false}
                tickLine={false}
                width={38}
              />
              <Tooltip cursor={{ fill: '#F4F1EC' }} content={<EditorialTooltip unit=" 億元" />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
              <Bar dataKey="2024年" fill={COLORS.sand} radius={[2, 2, 0, 0]} maxBarSize={44}>
                <LabelList
                  dataKey="2024年"
                  position="top"
                  formatter={(v: unknown) => (typeof v === 'number' ? v.toFixed(2) : String(v ?? ''))}
                  style={{ fill: COLORS.axis, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                />
              </Bar>
              <Bar dataKey="2025年" fill={COLORS.espresso} radius={[2, 2, 0, 0]} maxBarSize={44}>
                <LabelList
                  dataKey="2025年"
                  position="top"
                  formatter={(v: unknown) => (typeof v === 'number' ? v.toFixed(2) : String(v ?? ''))}
                  style={{
                    fill: COLORS.espresso,
                    fontSize: 11,
                    fontWeight: 600,
                    fontFamily: 'IBM Plex Mono',
                  }}
                />
              </Bar>
            </BarChart>
          ) : (
            <BarChart
              data={TABLE_3_2.chartMargins}
              margin={{ top: 20, right: 20, left: 4, bottom: 4 }}
              barGap={8}
            >
              <CartesianGrid vertical={false} stroke={COLORS.grid} strokeDasharray="3 3" />
              <XAxis
                dataKey="item"
                tick={{ fill: '#1C1714', fontSize: 12 }}
                axisLine={{ stroke: COLORS.stone }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 55]}
                tick={{ fill: COLORS.axis, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
                width={42}
              />
              <Tooltip cursor={{ fill: '#F4F1EC' }} content={<EditorialTooltip unit="%" />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
              <Bar dataKey="2024年" fill={COLORS.sand} radius={[2, 2, 0, 0]} maxBarSize={56}>
                <LabelList
                  dataKey="2024年"
                  position="top"
                  formatter={(v: unknown) => (typeof v === 'number' ? `${v.toFixed(2)}%` : String(v ?? ''))}
                  style={{ fill: COLORS.axis, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                />
              </Bar>
              <Bar dataKey="2025年" fill={COLORS.bronze} radius={[2, 2, 0, 0]} maxBarSize={56}>
                <LabelList
                  dataKey="2025年"
                  position="top"
                  formatter={(v: unknown) => (typeof v === 'number' ? `${v.toFixed(2)}%` : String(v ?? ''))}
                  style={{
                    fill: COLORS.espresso,
                    fontSize: 11,
                    fontWeight: 600,
                    fontFamily: 'IBM Plex Mono',
                  }}
                />
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function HalfYearFinancialChart() {
  return (
    <div className="bg-white border border-[#E4DFD8] p-5 md:p-6">
      <div className="text-xs font-medium text-[#70665C] mb-4">
        圖示 · 依據表3-3原始數據繪製（單位：億元；毛利率、稅後淨利及EPS詳見上表）
      </div>
      <div className="w-full h-60">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={TABLE_3_3.chartAmounts}
            margin={{ top: 20, right: 20, left: 4, bottom: 4 }}
            barGap={6}
          >
            <CartesianGrid vertical={false} stroke={COLORS.grid} strokeDasharray="3 3" />
            <XAxis
              dataKey="item"
              tick={{ fill: '#1C1714', fontSize: 12 }}
              axisLine={{ stroke: COLORS.stone }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: COLORS.axis, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
              axisLine={false}
              tickLine={false}
              width={38}
            />
            <Tooltip cursor={{ fill: '#F4F1EC' }} content={<EditorialTooltip unit=" 億元" />} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            <Bar dataKey="2025上半年" fill={COLORS.sand} radius={[2, 2, 0, 0]} maxBarSize={40}>
              <LabelList
                dataKey="2025上半年"
                position="top"
                formatter={(v: unknown) => (typeof v === 'number' ? v.toFixed(2) : String(v ?? ''))}
                style={{ fill: COLORS.axis, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
              />
            </Bar>
            <Bar dataKey="2026上半年" fill={COLORS.espresso} radius={[2, 2, 0, 0]} maxBarSize={40}>
              <LabelList
                dataKey="2026上半年"
                position="top"
                formatter={(v: unknown) => (typeof v === 'number' ? v.toFixed(2) : String(v ?? ''))}
                style={{
                  fill: COLORS.espresso,
                  fontSize: 11,
                  fontWeight: 600,
                  fontFamily: 'IBM Plex Mono',
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

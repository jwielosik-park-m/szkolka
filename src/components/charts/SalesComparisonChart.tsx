import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCompactMoney, formatMonth } from '@/lib/format'
import type { MonthlySalesComparison } from '@/types/report'
import { ChartTooltip } from './ChartTooltip'
import { AXIS_TICK, CHART_COLORS } from './chartTheme'

const CURRENT = 'Ostatnie 12 miesięcy'
const PREVIOUS = 'Rok wcześniej'

/** Sprzedaż w dwóch kolejnych latach. Serie różnią się kolorem i rodzajem linii. */
export function SalesComparisonChart({ data }: { data: MonthlySalesComparison[] }) {
  const points = data.map((point) => ({ ...point, label: formatMonth(point.month) }))

  return (
    <figure>
      <figcaption className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <LegendItem label={CURRENT} lineClassName="border-leaf-600" />
        <LegendItem label={PREVIOUS} lineClassName="border-dashed border-line-strong" />
      </figcaption>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={points} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke={CHART_COLORS.grid} />
          <XAxis
            dataKey="label"
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
            minTickGap={16}
          />
          <YAxis
            width={92}
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            tickFormatter={formatCompactMoney}
          />
          <Tooltip content={ChartTooltip} cursor={{ stroke: CHART_COLORS.comparison }} />
          <Line
            dataKey="previousYearValue"
            name={PREVIOUS}
            stroke={CHART_COLORS.comparison}
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={false}
            isAnimationActive={false}
          />
          <Line
            dataKey="value"
            name={CURRENT}
            stroke={CHART_COLORS.series}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 5, stroke: CHART_COLORS.surface, strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </figure>
  )
}

function LegendItem({ label, lineClassName }: { label: string; lineClassName: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className={`w-6 border-t-2 ${lineClassName}`} />
      {label}
    </span>
  )
}

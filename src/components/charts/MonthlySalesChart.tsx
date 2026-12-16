import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatCompactMoney, formatMonth } from '@/lib/format'
import type { MonthlyValue } from '@/types/report'
import { ChartTooltip } from './ChartTooltip'
import { AXIS_TICK, CHART_COLORS } from './chartTheme'

export function MonthlySalesChart({ data }: { data: MonthlyValue[] }) {
  const points = data.map(({ month, value }) => ({ label: formatMonth(month), value }))

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={points} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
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
        <Tooltip content={ChartTooltip} cursor={{ fill: CHART_COLORS.hover }} />
        <Bar
          dataKey="value"
          name="Sprzedaż netto"
          fill={CHART_COLORS.series}
          maxBarSize={24}
          radius={[4, 4, 0, 0]}
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}

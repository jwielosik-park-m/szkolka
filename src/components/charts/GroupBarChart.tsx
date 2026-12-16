import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatWholeMoney } from '@/lib/format'
import { PLANT_GROUP_LABELS } from '@/lib/labels'
import type { PlantGroup } from '@/types/plant'
import { ChartTooltip } from './ChartTooltip'
import { AXIS_TICK, CHART_COLORS } from './chartTheme'

const ROW_HEIGHT = 44

interface GroupBarChartProps {
  /** Nazwa wartości w dymku. */
  name: string
  data: Array<{ group: PlantGroup; value: number }>
}

/** Poziome słupki od największej grupy. Każdy ma podpisaną kwotę, więc oś jest zbędna. */
export function GroupBarChart({ name, data }: GroupBarChartProps) {
  const bars = data
    .map(({ group, value }) => ({ label: PLANT_GROUP_LABELS[group], value }))
    .sort((a, b) => b.value - a.value)

  return (
    <ResponsiveContainer width="100%" height={bars.length * ROW_HEIGHT}>
      <BarChart data={bars} layout="vertical" margin={{ top: 0, right: 96, bottom: 0, left: 0 }}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="label"
          width={116}
          tick={AXIS_TICK}
          tickLine={false}
          axisLine={{ stroke: CHART_COLORS.grid }}
        />
        <Tooltip content={ChartTooltip} cursor={{ fill: CHART_COLORS.hover }} />
        <Bar
          dataKey="value"
          name={name}
          fill={CHART_COLORS.series}
          maxBarSize={22}
          radius={[0, 4, 4, 0]}
          isAnimationActive={false}
        >
          <LabelList
            dataKey="value"
            position="right"
            fill={CHART_COLORS.text}
            fontSize={13}
            formatter={(value) => formatWholeMoney(Number(value))}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

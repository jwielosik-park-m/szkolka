/** Kolory wykresów. Zmienne CSS w index.css biorą wartości z tokenów Tailwinda. */
export const CHART_COLORS = {
  series: 'var(--chart-series)',
  comparison: 'var(--chart-comparison)',
  grid: 'var(--chart-grid)',
  hover: 'var(--chart-hover)',
  text: 'var(--chart-text)',
  surface: 'var(--chart-surface)',
} as const

export const AXIS_TICK = { fill: CHART_COLORS.text, fontSize: 13 }

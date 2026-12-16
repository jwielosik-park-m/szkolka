interface PlantingRow {
  radius: number
  spacing: number
  className: string
  /** Puste miejsca po wydanych roślinach, licząc od lewej. */
  gaps: number[]
}

const ROWS: PlantingRow[] = [
  { radius: 10, spacing: 25, className: 'fill-leaf-600', gaps: [5, 6, 17] },
  { radius: 10, spacing: 25, className: 'fill-leaf-600', gaps: [11] },
  { radius: 21, spacing: 52, className: 'fill-leaf-400', gaps: [3] },
  { radius: 21, spacing: 52, className: 'fill-leaf-400', gaps: [7, 8] },
  { radius: 6, spacing: 16, className: 'fill-leaf-200', gaps: [9, 10, 11, 30] },
  { radius: 6, spacing: 16, className: 'fill-leaf-200', gaps: [22, 23] },
  { radius: 6, spacing: 16, className: 'fill-leaf-200', gaps: [4] },
  { radius: 33, spacing: 80, className: 'fill-leaf-700', gaps: [4] },
  { radius: 14, spacing: 36, className: 'fill-leaf-400', gaps: [2, 12, 13] },
  { radius: 14, spacing: 36, className: 'fill-leaf-400', gaps: [8] },
  { radius: 33, spacing: 80, className: 'fill-leaf-700', gaps: [1, 6] },
  { radius: 10, spacing: 25, className: 'fill-leaf-600', gaps: [14, 15] },
  { radius: 10, spacing: 25, className: 'fill-leaf-600', gaps: [3, 20] },
  { radius: 21, spacing: 52, className: 'fill-leaf-400', gaps: [5] },
  { radius: 6, spacing: 16, className: 'fill-leaf-200', gaps: [15, 16, 17] },
  { radius: 6, spacing: 16, className: 'fill-leaf-200', gaps: [35] },
]

const WIDTH = 700
const ROW_GAP = 13

const positionedRows = ROWS.reduce<Array<PlantingRow & { centerY: number }>>((placed, row) => {
  const previous = placed.at(-1)
  const top = previous ? previous.centerY + previous.radius + ROW_GAP : ROW_GAP
  return [...placed, { ...row, centerY: top + row.radius }]
}, [])

const lastRow = positionedRows.at(-1)
const HEIGHT = lastRow ? lastRow.centerY + lastRow.radius + ROW_GAP : 0

/** Kwatera widziana z góry: każdy rząd to jeden gatunek, puste kręgi to rośliny już wydane. */
export function NurseryPlan({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      {positionedRows.map((row) =>
        Array.from({ length: Math.ceil(WIDTH / row.spacing) + 1 }, (_, index) => {
          const isGap = row.gaps.includes(index)
          return (
            <circle
              key={`${row.centerY}-${index}`}
              cx={index * row.spacing + row.spacing / 2}
              cy={row.centerY}
              r={isGap ? row.radius - 1 : row.radius}
              className={isGap ? 'fill-none stroke-leaf-700' : row.className}
              strokeWidth={isGap ? 1.5 : undefined}
            />
          )
        }),
      )}
    </svg>
  )
}

interface ChartDataProps {
  caption: string
  /** Pierwsza kolumna nazywa wiersze, pozostałe to liczby. */
  columns: string[]
  rows: string[][]
}

/** Te same dane co na wykresie, w tabeli: dla czytników ekranu i do odczytania dokładnych kwot. */
export function ChartData({ caption, columns, rows }: ChartDataProps) {
  const [rowHeader, ...valueHeaders] = columns

  return (
    <details className="mt-4 text-sm">
      <summary className="inline-flex min-h-9 cursor-pointer items-center rounded-control font-semibold text-leaf-700 hover:underline">
        Pokaż dane w tabeli
      </summary>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col" className="py-1.5 pr-4 font-semibold">
                {rowHeader}
              </th>
              {valueHeaders.map((header) => (
                <th key={header} scope="col" className="py-1.5 pl-4 text-right font-semibold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...values]) => (
              <tr key={name} className="border-t border-line">
                <th scope="row" className="py-1.5 pr-4 font-normal">
                  {name}
                </th>
                {values.map((value, index) => (
                  <td
                    key={valueHeaders[index]}
                    className="whitespace-nowrap py-1.5 pl-4 text-right tabular-nums"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}

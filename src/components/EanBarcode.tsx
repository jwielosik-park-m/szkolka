import { encodeEan13 } from '@/lib/eanBars'

const QUIET_ZONE = 9
const HEIGHT = 46

/** Kod kreskowy, który można zeskanować z ekranu lub wydruku. */
export function EanBarcode({ ean }: { ean: string }) {
  const modules = encodeEan13(ean)
  if (!modules) return <span className="tabular-nums">{ean}</span>

  return (
    <figure className="inline-flex flex-col items-center gap-1 rounded bg-white px-2 pb-1 pt-2">
      <svg
        viewBox={`0 0 ${modules.length + 2 * QUIET_ZONE} ${HEIGHT}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="h-14 w-56"
        preserveAspectRatio="none"
      >
        {Array.from(modules, (module, index) =>
          module === '1' ? (
            <rect key={index} x={QUIET_ZONE + index} y={0} width={1} height={HEIGHT} fill="black" />
          ) : null,
        )}
      </svg>
      <figcaption className="text-sm tabular-nums tracking-widest text-black">
        <span className="sr-only">EAN: </span>
        {ean}
      </figcaption>
    </figure>
  )
}

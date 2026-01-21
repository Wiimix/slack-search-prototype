import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

export type ViewMode = 'numbers' | 'chart'

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function hashToUnit(s: string) {
  // Deterministic 0..1 for stable “data shape” per key (no randomness at runtime).
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967295
}

export function CountViz(props: {
  count: number
  percent: number // 0..100
  viewMode: ViewMode
  id: string
  staggerIndex?: number
  className?: string
  pillClassName?: string
}) {
  const { count, percent, viewMode, id, staggerIndex = 0, className, pillClassName } = props
  const reduce = useReducedMotion()

  const p = clamp(percent, 0, 100)
  const base = hashToUnit(id)
  // Keep a small deterministic variation so rows don't feel "too perfect".
  const factor = 0.92 + base * 0.08
  const width = clamp(p * factor, 0, 100)

  // CSS-like ease-out.
  const easeOutBezier: [number, number, number, number] = [0, 0, 0.2, 1]
  const easeBezier: [number, number, number, number] = [0.4, 0, 0.2, 1]

  const tNumbers = reduce
    ? { duration: 0 }
    : {
        duration: 0.14,
        ease: easeOutBezier,
        delay: viewMode === 'numbers' ? 0.06 : 0,
      }

  const tChart = reduce
    ? { duration: 0 }
    : {
        duration: 0.22,
        ease: easeBezier,
        delay: viewMode === 'chart' ? 0.06 : 0,
      }

  return (
    <div
      className={cn(
        // Fixed slot to avoid layout shifts when swapping numbers ↔ chart.
        'relative h-6 w-[56px] shrink-0',
        className,
      )}
      aria-label={viewMode === 'numbers' ? `Count: ${count}` : `Chart for count: ${count}`}
    >
      <motion.div
        className="absolute inset-0 flex items-center justify-end"
        animate={{ opacity: viewMode === 'numbers' ? 1 : 0 }}
        transition={tNumbers}
        style={{ pointerEvents: viewMode === 'numbers' ? 'auto' : 'none' }}
        aria-hidden={viewMode !== 'numbers'}
      >
        <span
          className={cn(
            'rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700',
            pillClassName,
          )}
        >
          {count}
        </span>
      </motion.div>

      <motion.div
        className="absolute inset-0 flex items-center"
        style={{ transformOrigin: 'left center', pointerEvents: 'none' }}
        animate={{
          opacity: viewMode === 'chart' ? 1 : 0,
          scaleX: viewMode === 'chart' ? 1 : 0.96,
        }}
        transition={tChart}
        aria-hidden={viewMode !== 'chart'}
      >
        <div className="w-full" aria-hidden="true">
          <div className="h-[6px] w-full overflow-hidden rounded-full bg-slate-200">
            <motion.div
              className={cn('h-full rounded-full bg-indigo-500')}
              animate={{ width: viewMode === 'chart' ? `${width}%` : '0%' }}
              transition={{
                duration: reduce ? 0 : viewMode === 'chart' ? 0.22 : 0.16,
                ease: easeBezier,
                // Stagger across rows for a "sweep" feel while keeping it subtle.
                delay: reduce ? 0 : viewMode === 'chart' ? 0.06 + staggerIndex * 0.02 : 0,
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}


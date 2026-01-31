import { useEffect, useState, useRef } from 'react'

interface StatItem {
  label: string
  value: number
  suffix: string
  prefix?: string
}

const stats: StatItem[] = [
  { label: 'Trees Saved', value: 2500, suffix: '+', prefix: '' },
  { label: 'CO₂ Captured per Ton', value: 27, suffix: ' tons', prefix: '' },
  { label: 'Gross Profit Margin', value: 50, suffix: '%', prefix: '>' },
  { label: 'Cheaper than Wood', value: 50, suffix: '%', prefix: '' },
]

function useCountUp(end: number, duration: number = 2000, startOnView: boolean = true) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!startOnView) {
      setHasStarted(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [hasStarted, startOnView])

  useEffect(() => {
    if (!hasStarted) return

    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [end, duration, hasStarted])

  return { count, ref }
}

export default function StatsCounter() {
  return (
    <section className="bg-gradient-to-r from-forest-600 to-forest-700 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StatCard({ stat }: { stat: StatItem }) {
  const { count, ref } = useCountUp(stat.value)

  return (
    <div
      ref={ref}
      className="text-center text-white animate-fade-in"
    >
      <div className="text-4xl md:text-5xl font-bold mb-2">
        {stat.prefix}
        {count.toLocaleString()}
        {stat.suffix}
      </div>
      <div className="text-forest-100 text-sm md:text-base font-medium">
        {stat.label}
      </div>
    </div>
  )
}

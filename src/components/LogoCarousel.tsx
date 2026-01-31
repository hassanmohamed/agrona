import { useRef, useState } from 'react'

// Partner logos with placeholder text (in production, these would be actual images)
const partners = [
  { name: 'JEC World', subtitle: '2023 Winner' },
  { name: 'SXSW', subtitle: 'Showcase' },
  { name: 'Flat6Labs', subtitle: 'Alumni' },
  { name: 'GSVC', subtitle: 'UC Berkeley' },
  { name: 'Circular Valley', subtitle: 'Member' },
  { name: 'ATICO', subtitle: 'Partner' },
  { name: 'Cairo ICT', subtitle: 'Innovation Arena' },
]

export default function LogoCarousel() {
  const [isPaused, setIsPaused] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-10">
          Trusted by Industry Leaders & Award Winners
        </h3>
        <div
          ref={containerRef}
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`flex gap-12 ${isPaused ? '' : 'animate-scroll'}`}
            style={{
              width: 'fit-content',
            }}
          >
            {/* Duplicate logos for seamless loop */}
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 w-40 h-24 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center px-4 hover:shadow-md transition-shadow cursor-pointer group"
              >
                <span className="text-lg font-bold text-gray-800 group-hover:text-forest-600 transition-colors">
                  {partner.name}
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  {partner.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </section>
  )
}

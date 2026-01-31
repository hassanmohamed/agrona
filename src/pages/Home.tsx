import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import StatsCounter from '@/components/StatsCounter'
import LogoCarousel from '@/components/LogoCarousel'
import { ArrowRight, Leaf, Zap, DollarSign, Shield, Play } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: '100% Eco-Friendly',
    description: 'Made entirely from agricultural waste with no petroleum chemicals.',
  },
  {
    icon: Shield,
    title: 'Formaldehyde Free',
    description: 'Bio-based resins that are safe for health and environment.',
  },
  {
    icon: DollarSign,
    title: '50% Cheaper',
    description: 'Competitive pricing compared to traditional wood panels.',
  },
  {
    icon: Zap,
    title: 'Energy Efficient',
    description: 'Uses 84% less energy in production than competitors.',
  },
]

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/hero-forest.png"
            alt="Forest"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="space-y-5 mb-10">
              <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                <span className="text-red-400">2 Billion</span> trees are cut down every year.
              </p>
              <p className="text-xl md:text-2xl text-gray-300 font-medium">
                Accelerating climate change.
              </p>
              
              {/* Centered Play Button */}
              <div className="flex justify-center py-4">
                <a
                  href="https://youtu.be/SVkCohEfEqI?si=rgoI7fdiIy-6-QMc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="relative">
                    {/* Slow Pulse Animation */}
                    <div 
                      className="absolute inset-0 rounded-full bg-forest-500/30" 
                      style={{ animation: 'ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite' }}
                    />
                    {/* Play Button */}
                    <div className="relative w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center group-hover:bg-forest-500 group-hover:border-forest-500 transition-all duration-300 group-hover:scale-110 cursor-pointer">
                      <Play className="w-6 h-6 lg:w-7 lg:h-7 text-white fill-white ml-0.5" />
                    </div>
                  </div>
                </a>
              </div>

              <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                We make wood{' '}
                <span className="text-forest-400">without cutting a single tree.</span>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products">
                <Button size="lg" className="group">
                  View Our Products
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/technology">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Learn How We Do It
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <StatsCounter />

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Agrona?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our chipboard panels offer the perfect combination of sustainability,
              quality, and affordability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl bg-gray-50 hover:bg-forest-50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animation: 'slideUp 0.5s ease-out forwards',
                  animationFillMode: 'both'
                }}
              >
                <div className="w-14 h-14 rounded-xl bg-forest-100 flex items-center justify-center mb-5 group-hover:bg-forest-200 transition-colors group-hover:scale-110 duration-300">
                  <feature.icon className="w-7 h-7 text-forest-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logo Carousel */}
      <LogoCarousel />

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Go Green?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join the sustainable materials revolution. Get in touch with our team
            to discuss your project requirements and receive a custom quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg">
                Get a Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

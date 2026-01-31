import ProductCard from '@/components/ProductCard'
import ComparisonTable from '@/components/ComparisonTable'
import { Ruler, Layers, Check, Home, Building2, Grid3X3, Footprints } from 'lucide-react'

const productVariants = [
  {
    name: 'Type P1 Chipboard',
    description: 'General purpose panels suitable for a wide range of applications where minimal structural requirements are needed.',
    category: 'General Use',
    thicknessRange: '6mm - 24mm',
    imageUrl: null,
  },
  {
    name: 'Type P2 Chipboard',
    description: 'Designed specifically for furniture and interior applications in dry conditions. Excellent finish quality.',
    category: 'Furniture / Dry',
    thicknessRange: '6mm - 24mm',
    imageUrl: null,
  },
  {
    name: 'Type P3 Chipboard',
    description: 'Non-load bearing panels engineered for humid conditions. Ideal for bathrooms and kitchens.',
    category: 'Humid Conditions',
    thicknessRange: '6mm - 24mm',
    imageUrl: null,
  },
  {
    name: 'Type P4 Chipboard',
    description: 'Load-bearing panels for dry conditions. Suitable for structural applications and heavy-duty use.',
    category: 'Load Bearing',
    thicknessRange: '6mm - 24mm',
    imageUrl: null,
  },
]

const useCases = [
  { icon: Home, name: 'Furniture', description: 'Cabinets, tables, shelving units' },
  { icon: Building2, name: 'Construction', description: 'Wall panels, roofing substrates' },
  { icon: Grid3X3, name: 'Partitioning', description: 'Office dividers, room partitions' },
  { icon: Footprints, name: 'Flooring', description: 'Underlayment, subflooring' },
]

const features = [
  '100% eco-friendly production',
  'No petroleum chemicals',
  'Thermal insulator',
  'Noise insulator',
  'Faster finishing',
  'E0 compliant (formaldehyde-free)',
]

export default function Products() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-wood-600 to-wood-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Products
            </h1>
            <p className="text-xl text-wood-100 leading-relaxed">
              High-quality, sustainable chipboard panels made from agricultural
              waste and bio-based resins.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Product Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Agrona Chipboard (Particleboard)
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our chipboard panels are manufactured using patented technology that
                transforms agricultural waste into premium wood alternatives. Each panel
                is crafted to meet international quality standards while being 100%
                eco-friendly.
              </p>

              {/* Specifications */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Ruler className="w-6 h-6 text-forest-600" />
                  <div>
                    <div className="text-sm text-gray-500">Dimensions</div>
                    <div className="font-semibold text-gray-900">1220 x 2440 mm</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Layers className="w-6 h-6 text-forest-600" />
                  <div>
                    <div className="text-sm text-gray-500">Thickness</div>
                    <div className="font-semibold text-gray-900">6mm - 24mm</div>
                  </div>
                </div>
              </div>

              {/* Features List */}
              <div className="grid grid-cols-2 gap-3">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-forest-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-forest-600" />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-forest-50 to-wood-50 rounded-2xl p-8 flex items-center justify-center min-h-[400px]">
              <img
                src="/assets/agrona-chipboard-texture.png"
                alt="Agrona Chipboard Texture"
                className="max-w-full max-h-[350px] object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Variants */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Product Variants
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Choose the right panel type for your specific application needs. 
                Our panels come in various thicknesses and specifications to suit every project.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src="/assets/product-variants.png" 
                alt="Agrona Product Variants Stack" 
                className="rounded-xl shadow-lg max-h-[300px] object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {productVariants.map((product) => (
              <ProductCard
                key={product.name}
                name={product.name}
                description={product.description}
                category={product.category}
                thicknessRange={product.thicknessRange}
                imageUrl={product.imageUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Use Cases
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our chipboard panels are versatile and suitable for various applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase) => (
              <div
                key={useCase.name}
                className="group p-6 bg-gradient-to-br from-forest-50 to-white rounded-2xl border border-forest-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-forest-100 flex items-center justify-center mb-4 group-hover:bg-forest-200 transition-colors">
                  <useCase.icon className="w-6 h-6 text-forest-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {useCase.name}
                </h3>
                <p className="text-gray-600 text-sm">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Technical Comparison
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how Agrona panels compare to traditional competitors.
            </p>
          </div>

          <ComparisonTable />
        </div>
      </section>
    </div>
  )
}

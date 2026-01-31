import { useState } from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { AlertTriangle, Lightbulb, Cog, TreePine, Factory } from 'lucide-react'

const processSteps = [
  {
    id: 1,
    title: 'Agri-Residue Collection',
    description:
      'We collect agricultural waste such as rice straw, bagasse, and other crop residues from farms. This waste would otherwise be burned, causing pollution.',
    image: '/assets/process-collection.jpg',
  },
  {
    id: 2,
    title: 'Processing & Preparation',
    description:
      'The collected residues are cleaned, processed, and prepared for the manufacturing process. This includes sizing and moisture control.',
    image: null,
  },
  {
    id: 3,
    title: 'Mixing with Bio-Based Resin',
    description:
      'The processed material is mixed with our proprietary bio-based resin, which is 100% formaldehyde-free and environmentally safe.',
    image: null,
  },
  {
    id: 4,
    title: 'Hot Pressing & Curing',
    description:
      'The mixture is subjected to hot pressing and curing, which bonds the materials together into a solid, durable panel.',
    image: '/assets/process-production.jpeg',
  },
  {
    id: 5,
    title: 'Final Panel Production',
    description:
      'The finished panels are cut to standard sizes, quality tested, and prepared for distribution to customers worldwide.',
    image: null,
  },
]

const problems = [
  {
    icon: TreePine,
    title: 'Deforestation Crisis',
    stat: '2 Billion',
    description: 'trees are cut down every year for wood panel production globally.',
  },
  {
    icon: AlertTriangle,
    title: 'Health Hazards',
    stat: 'Formaldehyde',
    description:
      'Traditional wood panels use urea formaldehyde resins, classified as carcinogenic.',
  },
  {
    icon: Factory,
    title: 'High Energy Consumption',
    stat: '1000 kWh',
    description:
      'Traditional production requires massive energy input per ton of product.',
  },
]

export default function Technology() {
  const [openStep, setOpenStep] = useState<number>(1)

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-forest-700 to-forest-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Technology
            </h1>
            <p className="text-xl text-forest-100 leading-relaxed">
              Patented technology transforming agricultural waste into premium,
              sustainable wood panels.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* The Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 text-sm font-medium px-4 py-2 rounded-full mb-4">
              <AlertTriangle size={16} />
              <span>The Problem</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The Environmental Crisis
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Traditional wood panel production is devastating our planet and
              harming human health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {problems.map((problem) => (
              <div
                key={problem.title}
                className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl border border-red-100"
              >
                <div className="w-14 h-14 rounded-xl bg-red-100 flex items-center justify-center mb-6">
                  <problem.icon className="w-7 h-7 text-red-600" />
                </div>
                <div className="text-3xl font-bold text-red-600 mb-2">
                  {problem.stat}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {problem.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="py-20 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-forest-100 text-forest-700 text-sm font-medium px-4 py-2 rounded-full mb-4">
                <Lightbulb size={16} />
                <span>The Solution</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Agrona's Patented Technology
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                We've developed a revolutionary process that transforms agricultural
                waste into high-quality wood panels using bio-based resins instead
                of harmful formaldehyde-based adhesives.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-forest-100 flex items-center justify-center flex-shrink-0">
                    <Cog className="w-5 h-5 text-forest-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      84% Less Energy
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Our process uses only 160 kWh compared to 1000 kWh for competitors.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-forest-100 flex items-center justify-center flex-shrink-0">
                    <TreePine className="w-5 h-5 text-forest-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Zero Trees Cut
                    </h4>
                    <p className="text-gray-600 text-sm">
                      100% of our raw materials come from agricultural waste.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-forest-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-forest-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Formaldehyde Free
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Our bio-based resins are completely safe for human health.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="/assets/process-production.jpeg"
                alt="Agrona Production Process"
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Production Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From agricultural waste to premium wood panels in five steps.
            </p>
          </div>

          <div className="mb-12 rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <img 
              src="/assets/Our-Production-Process.png" 
              alt="Agrona Production Process Diagram" 
              className="w-full h-auto"
            />
          </div>

          <Accordion>
            {processSteps.map((step) => (
              <AccordionItem
                key={step.id}
                isOpen={openStep === step.id}
                onToggle={() => setOpenStep(openStep === step.id ? 0 : step.id)}
              >
                <AccordionTrigger
                  isOpen={openStep === step.id}
                  onClick={() => setOpenStep(openStep === step.id ? 0 : step.id)}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        openStep === step.id
                          ? 'bg-forest-600 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {step.id}
                    </div>
                    <span className="font-semibold">{step.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent isOpen={openStep === step.id}>
                  <div className="ml-14">
                    <p className="mb-4">{step.description}</p>
                    {step.image && (
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full max-w-md rounded-lg shadow-sm"
                      />
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-gradient-to-b from-forest-800 to-forest-900 text-white relative">
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Environmental Impact</h2>
            <p className="text-forest-200">Every ton of Agrona panels makes a difference.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-green-400 mb-2">3</div>
              <div className="text-forest-200">Trees Saved per Ton</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-green-400 mb-2">27</div>
              <div className="text-forest-200">Tons CO₂ Captured per Ton</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-green-400 mb-2">84%</div>
              <div className="text-forest-200">Less Energy Used</div>
            </div>
          </div>
        </div>
        {/* Decorative bottom border to separate from footer */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-forest-700" />
      </section>
    </div>
  )
}

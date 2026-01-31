import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Award, Handshake, Lightbulb, ExternalLink } from 'lucide-react'

const newsItems = [
  {
    id: 1,
    title: 'Agrona Wins JEC World 2023',
    date: '2023-05-10',
    content:
      'Agrona was recognized at JEC World 2023 in Paris, winning an award for innovation in sustainable composite materials. This prestigious recognition highlights our commitment to revolutionizing the materials industry.',
    tags: ['Award', 'International'],
    icon: Award,
    images: ['/assets/JEC_Composites.jpg'],
  },
  {
    id: 2,
    title: 'GSVC at UC Berkeley - 4th Place',
    date: '2023-04-15',
    content:
      'Agrona placed 4th at the Global Social Venture Competition at UC Berkeley, competing against top sustainable startups from around the world. This achievement validates our business model and impact potential.',
    tags: ['Award', 'Competition'],
    icon: Award,
    images: ['/assets/BerkleyPrize.png', '/assets/BerkleyAllTeams.jpg'],
  },
  {
    id: 3,
    title: 'Strategic Partnership with ATICO',
    date: '2023-03-20',
    content:
      'We are excited to announce our manufacturing partnership with ATICO, enabling us to scale production and meet growing demand for sustainable wood panels across the region.',
    tags: ['Partnership'],
    icon: Handshake,
    images: [],
  },
  {
    id: 4,
    title: 'Cairo ICT Innovation Arena',
    date: '2023-02-28',
    content:
      'Agrona showcased its innovative technology at Cairo ICT Innovation Arena, demonstrating our production process and products to industry leaders and government officials.',
    tags: ['Event', 'Innovation'],
    icon: Lightbulb,
    images: [],
  },
  {
    id: 5,
    title: 'SXSW Showcase',
    date: '2022-11-15',
    content:
      'Agrona was selected to present at SXSW, gaining international exposure and connecting with potential partners, investors, and customers from the global sustainability community.',
    tags: ['Event', 'International'],
    icon: Lightbulb,
    images: [],
  },
]

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function News() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-forest-600 to-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              News & Media
            </h1>
            <p className="text-xl text-forest-100 leading-relaxed">
              Stay updated with our latest achievements, partnerships, and
              industry recognition.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* News List */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {newsItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden hover:border-forest-300">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-forest-100 flex items-center justify-center flex-shrink-0 group-hover:bg-forest-200 transition-colors">
                        <item.icon className="w-6 h-6 text-forest-600" />
                      </div>
                      <div>
                        <CardTitle className="text-xl group-hover:text-forest-600 transition-colors">
                          {item.title}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                          <Calendar size={14} />
                          <span>{formatDate(item.date)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed mb-4">{item.content}</p>
                  {item.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {item.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`${item.title} - Image ${idx + 1}`}
                          className="w-full h-40 object-cover object-top rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                        />
                      ))}
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium px-3 py-1 bg-forest-50 text-forest-700 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button className="text-sm font-medium text-forest-600 hover:text-forest-700 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Read more
                      <ExternalLink size={14} />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Press Contact */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Media Inquiries</h2>
          <p className="text-gray-600 mb-6">
            For press and media inquiries, please contact us at:
          </p>
          <a
            href="mailto:mohamad.kafafy@agrona.net"
            className="text-forest-600 font-semibold hover:text-forest-700 text-lg"
          >
            mohamad.kafafy@agrona.net
          </a>
        </div>
      </section>
    </div>
  )
}

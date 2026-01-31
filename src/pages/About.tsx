import TeamMember from '@/components/TeamMember'
import { Target, Eye, Handshake } from 'lucide-react'

const teamMembers = [
  {
    fullName: 'Mohamed Kafafy',
    position: 'CEO',
    bio: 'MSc. Composites',
    photoUrl: '/assets/Mohamed_Kafafy.png',
  },
  {
    fullName: 'Mohamed Radwan',
    position: 'Composites Tech Consultant',
    bio: '10 years experience in Composites technology in GCC',
    photoUrl: '/assets/Mohamed_Radwan.jpg',
  },
  {
    fullName: 'Yasmin Allam',
    position: 'R&D',
    bio: 'MSc from TU Berlin',
    photoUrl: '/assets/Yasmin_Allam.png',
  },
  {
    fullName: 'Ismael Jamal',
    position: 'Operations Manager',
    bio: 'Serial entrepreneur (2 startups with annual revenue of $1M)',
    photoUrl: '/assets/Ismael_Jamal.png',
  },
  {
    fullName: 'Islam Rizk',
    position: 'Engineering Manager',
    bio: 'BSc. Mechanical Design Engineering',
    photoUrl: '/assets/Islam_Rizk.png',
  },
  {
    fullName: 'A. Elmehy',
    position: 'Supply Chain Manager',
    bio: 'Ex. Founder of Palm Tree Block-Board Plant',
    photoUrl: '/assets/Ahmed_Elmehy.png',
  },
]

export default function About() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-forest-600 to-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About Agrona
            </h1>
            <p className="text-xl text-forest-100 leading-relaxed">
              We are an award-winning sustainable materials company, transforming
              agricultural waste into premium, eco-friendly wood panels.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-gradient-to-br from-forest-50 to-white p-8 rounded-2xl border border-forest-100">
              <div className="w-14 h-14 rounded-xl bg-forest-100 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-forest-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the market leader in green composites in the Middle East and Africa,
                and to protect the environment by providing sustainable alternatives to
                traditional wood-based materials.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-gradient-to-br from-wood-50 to-white p-8 rounded-2xl border border-wood-100">
              <div className="w-14 h-14 rounded-xl bg-wood-100 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-wood-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Producing high-value chipboard from wasted resources to meet international
                standards and save our environment. We turn agricultural waste into
                premium, formaldehyde-free panels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A dedicated team of experts committed to revolutionizing the
              sustainable materials industry.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <TeamMember
                key={member.fullName}
                fullName={member.fullName}
                position={member.position}
                bio={member.bio}
                photoUrl={member.photoUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Partners
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We work with leading organizations to deliver quality and scale.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 text-center min-w-[200px]">
              <div className="w-16 h-16 rounded-full bg-forest-100 flex items-center justify-center mx-auto mb-4">
                <Handshake className="w-8 h-8 text-forest-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">ATICO</h3>
              <p className="text-gray-600 text-sm">Manufacturing Partner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-forest-800 to-forest-900 text-white relative">
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">2,500+</div>
              <div className="text-forest-200 text-sm">Trees Saved</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">27 tons</div>
              <div className="text-forest-200 text-sm">CO₂ Captured/Ton</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">E0</div>
              <div className="text-forest-200 text-sm">Compliant Standard</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-forest-200 text-sm">Formaldehyde Free</div>
            </div>
          </div>
        </div>
        {/* Decorative bottom border to separate from footer */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-forest-700" />
      </section>
    </div>
  )
}

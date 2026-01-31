import { Card, CardContent } from '@/components/ui/card'
import { User } from 'lucide-react'

interface TeamMemberProps {
  fullName: string
  position: string
  bio?: string
  photoUrl?: string | null
}

export default function TeamMember({
  fullName,
  position,
  bio,
  photoUrl,
}: TeamMemberProps) {
  return (
    <Card className="group text-center hover:border-forest-300">
      <CardContent className="pt-8 pb-6">
        <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-forest-100 to-forest-200 ring-4 ring-white shadow-lg group-hover:ring-forest-200 transition-all">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={fullName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User className="w-16 h-16 text-forest-400" />
            </div>
          )}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-forest-700 transition-colors">
          {fullName}
        </h3>
        <p className="text-forest-600 font-medium text-sm mb-3">{position}</p>
        {bio && (
          <p className="text-gray-500 text-sm leading-relaxed">{bio}</p>
        )}
      </CardContent>
    </Card>
  )
}

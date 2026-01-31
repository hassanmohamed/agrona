import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Package } from 'lucide-react'

interface ProductCardProps {
  name: string
  description: string
  category: string
  thicknessRange?: string
  imageUrl?: string | null
}

export default function ProductCard({
  name,
  description,
  category,
  thicknessRange,
  imageUrl,
}: ProductCardProps) {
  return (
    <Card className="group overflow-hidden hover:border-forest-300">
      <div className="relative h-48 bg-gradient-to-br from-forest-50 to-wood-50 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-16 h-16 text-forest-300" />
          </div>
        )}
        <div className="absolute top-3 right-3 bg-forest-600 text-white text-xs font-medium px-3 py-1 rounded-full">
          {category}
        </div>
      </div>
      <CardHeader>
        <CardTitle className="text-forest-800 group-hover:text-forest-600 transition-colors">
          {name}
        </CardTitle>
        {thicknessRange && (
          <CardDescription className="text-sm">
            Thickness: {thicknessRange}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  )
}

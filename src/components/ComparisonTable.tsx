import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Check, X } from 'lucide-react'

interface ComparisonRow {
  feature: string
  agrona: string | boolean
  competitors: string | boolean
  highlight?: boolean
}

const comparisonData: ComparisonRow[] = [
  {
    feature: 'Price per m²',
    agrona: '$7',
    competitors: '$10',
    highlight: true,
  },
  {
    feature: 'Resin Type',
    agrona: 'Bio-based (Safe)',
    competitors: 'Urea Formaldehyde (Carcinogenic)',
  },
  {
    feature: 'Formaldehyde Free',
    agrona: true,
    competitors: false,
    highlight: true,
  },
  {
    feature: 'Energy Usage',
    agrona: '160 kWh',
    competitors: '1000 kWh',
    highlight: true,
  },
  {
    feature: 'Raw Material',
    agrona: 'Agricultural Waste',
    competitors: 'Cut Trees / Wood Chips',
  },
  {
    feature: 'E0 Compliant',
    agrona: true,
    competitors: false,
  },
  {
    feature: 'Carbon Footprint',
    agrona: 'Negative (Captures CO2)',
    competitors: 'Positive (Releases CO2)',
    highlight: true,
  },
]

export default function ComparisonTable() {
  const renderValue = (value: string | boolean, isAgrona: boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
            <Check className="w-4 h-4 text-green-600" />
          </div>
          <span className="text-green-600 font-medium">Yes</span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
            <X className="w-4 h-4 text-red-600" />
          </div>
          <span className="text-red-600 font-medium">No</span>
        </div>
      )
    }
    return (
      <span className={isAgrona ? 'text-forest-700 font-medium' : 'text-gray-600'}>
        {value}
      </span>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[35%]">Feature</TableHead>
          <TableHead className="w-[32.5%]">
            <div className="flex items-center gap-2">
              <img src="/assets/AgronaLogo.png" alt="Agrona" className="h-6 w-auto" />
              <span>Agrona</span>
            </div>
          </TableHead>
          <TableHead className="w-[32.5%]">Competitors</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {comparisonData.map((row) => (
          <TableRow
            key={row.feature}
            className={row.highlight ? 'bg-forest-50/50' : ''}
          >
            <TableCell className="font-medium text-gray-900">
              {row.feature}
            </TableCell>
            <TableCell>{renderValue(row.agrona, true)}</TableCell>
            <TableCell>{renderValue(row.competitors, false)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

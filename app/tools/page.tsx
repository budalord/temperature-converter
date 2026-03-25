import { Metadata } from 'next'
import Link from 'next/link'
import { tools } from '@/config/tools'

export const metadata: Metadata = {
  title: 'Temperature Conversion Tools | TempConvert',
  description: 'Browse all temperature conversion calculators. Convert between Celsius, Fahrenheit, Kelvin, and Rankine.',
  alternates: {
    canonical: 'https://tempconvert.tools/tools',
  },
}

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">All Temperature Conversion Tools</h1>
        <p className="text-gray-600 mb-10">
          Choose a converter below to get started.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-1">{tool.name}</h2>
              <p className="text-sm text-gray-500">{tool.tagline}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
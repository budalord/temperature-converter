import { Metadata } from 'next'
import CelsiusToKelvinClient from './CelsiusToKelvinClient'

export const metadata: Metadata = {
  title: 'Celsius to Kelvin Converter | Temperature Calculator',
  description: 'Convert Celsius to Kelvin instantly. Free online temperature converter with formula explanation.',
  keywords: ['celsius to kelvin', 'c to k converter', 'temperature conversion'],
  alternates: {
    canonical: 'https://tempconvert.tools/celsius-to-kelvin',
  },
  openGraph: {
    title: 'Celsius to Kelvin Converter',
    description: 'Convert Celsius to Kelvin instantly with our free online calculator.',
    url: 'https://tempconvert.tools/celsius-to-kelvin',
    type: 'website',
  },
}

export default function CelsiusToKelvinPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Celsius to Kelvin Converter</h1>
        <p className="text-gray-600 mb-8">
          Enter a temperature in Celsius to instantly convert it to Kelvin.
        </p>
        <CelsiusToKelvinClient />
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">How do I convert Celsius to Kelvin?</summary>
              <p className="mt-2 text-gray-600">Use the formula: K = °C + 273.15. For example, 0°C = 273.15 K.</p>
            </details>
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">What is absolute zero in Celsius?</summary>
              <p className="mt-2 text-gray-600">Absolute zero is 0 K, which equals −273.15°C. It is the lowest possible temperature.</p>
            </details>
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Why is Kelvin used in science?</summary>
              <p className="mt-2 text-gray-600">Kelvin is the SI base unit for temperature. It starts at absolute zero, making it ideal for scientific calculations where negative temperatures would be problematic.</p>
            </details>
          </div>
        </section>
      </div>
    </main>
  )
}
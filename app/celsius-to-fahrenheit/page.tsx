import { Metadata } from 'next'
import CelsiusToFahrenheitClient from './CelsiusToFahrenheitClient'

export const metadata: Metadata = {
  title: 'Celsius to Fahrenheit Converter | Temperature Calculator',
  description: 'Convert Celsius to Fahrenheit instantly. Free online temperature converter with formula explanation and common reference points.',
  keywords: ['celsius to fahrenheit', 'c to f converter', 'temperature conversion'],
  alternates: {
    canonical: 'https://tempconvert.tools/celsius-to-fahrenheit',
  },
  openGraph: {
    title: 'Celsius to Fahrenheit Converter',
    description: 'Convert Celsius to Fahrenheit instantly with our free online calculator.',
    url: 'https://tempconvert.tools/celsius-to-fahrenheit',
    type: 'website',
  },
}

export default function CelsiusToFahrenheitPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Celsius to Fahrenheit Converter</h1>
        <p className="text-gray-600 mb-8">
          Enter a temperature in Celsius to instantly convert it to Fahrenheit.
        </p>
        <CelsiusToFahrenheitClient />
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">How do I convert Celsius to Fahrenheit?</summary>
              <p className="mt-2 text-gray-600">Use the formula: °F = °C × 9/5 + 32. For example, 100°C = 100 × 9/5 + 32 = 212°F.</p>
            </details>
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">What is 0°C in Fahrenheit?</summary>
              <p className="mt-2 text-gray-600">0°C equals 32°F, which is the freezing point of water.</p>
            </details>
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">What is 100°C in Fahrenheit?</summary>
              <p className="mt-2 text-gray-600">100°C equals 212°F, which is the boiling point of water at sea level.</p>
            </details>
          </div>
        </section>
      </div>
    </main>
  )
}
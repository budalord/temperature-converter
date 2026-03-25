import { Metadata } from 'next'
import FahrenheitToCelsiusClient from './FahrenheitToCelsiusClient'

export const metadata: Metadata = {
  title: 'Fahrenheit to Celsius Converter | Temperature Calculator',
  description: 'Convert Fahrenheit to Celsius instantly. Free online temperature converter with formula explanation and common reference points.',
  keywords: ['fahrenheit to celsius', 'f to c converter', 'temperature conversion', 'fahrenheit celsius calculator'],
  alternates: {
    canonical: 'https://tempconvert.tools/fahrenheit-to-celsius',
  },
  openGraph: {
    title: 'Fahrenheit to Celsius Converter',
    description: 'Convert Fahrenheit to Celsius instantly with our free online calculator.',
    url: 'https://tempconvert.tools/fahrenheit-to-celsius',
    type: 'website',
  },
}

export default function FahrenheitToCelsiusPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Fahrenheit to Celsius Converter</h1>
        <p className="text-gray-600 mb-8">
          Enter a temperature in Fahrenheit to instantly convert it to Celsius.
        </p>
        <FahrenheitToCelsiusClient />
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">How do I convert Fahrenheit to Celsius?</summary>
              <p className="mt-2 text-gray-600">Use the formula: °C = (°F - 32) × 5/9. For example, 98.6°F = (98.6 - 32) × 5/9 = 37°C.</p>
            </details>
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">What is 32°F in Celsius?</summary>
              <p className="mt-2 text-gray-600">32°F equals 0°C, which is the freezing point of water.</p>
            </details>
            <details className="border rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">What is 212°F in Celsius?</summary>
              <p className="mt-2 text-gray-600">212°F equals 100°C, which is the boiling point of water at sea level.</p>
            </details>
          </div>
        </section>
      </div>
    </main>
  )
}
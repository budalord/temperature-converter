import type { Metadata } from "next";
import TemperatureConverter from "@/components/TemperatureConverter";

export const metadata: Metadata = {
  title: "Temperature Converter – Celsius, Fahrenheit & Kelvin",
  description:
    "Free online temperature converter. Instantly convert Celsius to Fahrenheit, Fahrenheit to Celsius, and Kelvin conversions with formula explanations.",
  keywords: [
    "temperature converter",
    "celsius to fahrenheit",
    "fahrenheit to celsius",
    "kelvin converter",
  ],
};

export default function HomePage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-3 text-center">
        Temperature Converter
      </h1>
      <p className="text-center text-gray-500 mb-10 text-lg">
        Instantly convert between Celsius, Fahrenheit, and Kelvin. Enter any
        value and get all three units at once — no button needed.
      </p>

      <TemperatureConverter />

      <section className="mt-14 prose prose-gray max-w-none">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          How Temperature Conversion Works
        </h2>
        <p className="text-gray-600">
          The three most common temperature scales are <strong>Celsius (°C)</strong>,{" "}
          <strong>Fahrenheit (°F)</strong>, and <strong>Kelvin (K)</strong>. Each
          scale has a different zero point and degree size, so converting between
          them requires a simple formula rather than a fixed ratio.
        </p>
        <ul className="mt-4 space-y-1 text-gray-600 list-disc list-inside">
          <li>°F = (°C × 9/5) + 32</li>
          <li>°C = (°F − 32) × 5/9</li>
          <li>K = °C + 273.15</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <details className="border rounded-lg p-4">
            <summary className="font-semibold cursor-pointer">
              How do I use this temperature converter?
            </summary>
            <p className="mt-2 text-gray-600">
              Select your source unit (Celsius, Fahrenheit, or Kelvin) from the
              dropdown, type your value into the input field, and all three
              converted results appear instantly below.
            </p>
          </details>
          <details className="border rounded-lg p-4">
            <summary className="font-semibold cursor-pointer">
              What is the formula to convert Celsius to Fahrenheit?
            </summary>
            <p className="mt-2 text-gray-600">
              Multiply the Celsius value by 9/5 (1.8) and then add 32. For
              example, 100 °C × 1.8 + 32 = 212 °F — the boiling point of water.
            </p>
          </details>
          <details className="border rounded-lg p-4">
            <summary className="font-semibold cursor-pointer">
              What is absolute zero in Celsius and Fahrenheit?
            </summary>
            <p className="mt-2 text-gray-600">
              Absolute zero is 0 K, which equals −273.15 °C or −459.67 °F. It is
              the theoretical lowest possible temperature where all molecular
              motion stops.
            </p>
          </details>
          <details className="border rounded-lg p-4">
            <summary className="font-semibold cursor-pointer">
              Why does the US use Fahrenheit while most countries use Celsius?
            </summary>
            <p className="mt-2 text-gray-600">
              The United States adopted the Fahrenheit scale in the early 18th
              century and never switched to the metric system. Most other
              countries transitioned to Celsius as part of metrication during the
              20th century.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
import { Tool } from '@/lib/types'
import ToolJsonLd from '@/components/ToolJsonLd'

interface Props {
  tool: Tool
  children: React.ReactNode
}

export default function ToolLayout({ tool, children }: Props) {
  return (
    <>
      <ToolJsonLd tool={tool} />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-2">{tool.name}</h1>
        <p className="text-gray-500 mb-8">{tool.tagline}</p>

        {children}

        {tool.howToSteps.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold mb-4">How to Use</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              {tool.howToSteps.map((step: string, i: number) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {tool.faqs.map((faq, i) => (
              <details key={i} className="border rounded-lg p-4">
                <summary className="font-semibold cursor-pointer">{faq.q}</summary>
                <p className="mt-2 text-gray-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
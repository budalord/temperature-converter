import { Tool } from '@/lib/types'
import { siteConfig } from '@/config/site'

interface Props {
  tool: Tool
  url?: string
}

export default function ToolJsonLd({ tool, url }: Props) {
  const pageUrl = url ?? `${siteConfig.url}/tools/${tool.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': pageUrl,
        url: pageUrl,
        name: tool.name,
        description: tool.tagline,
      },
      {
        '@type': 'HowTo',
        name: `How to use ${tool.name}`,
        step: tool.howToSteps.map((step: string, i: number) => ({
          '@type': 'HowToStep',
          position: i + 1,
          text: step,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: tool.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
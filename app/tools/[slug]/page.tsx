import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getToolBySlug, getAllSlugs } from '@/config/tools'
import ToolLayout from '@/components/ToolLayout'
import TemperatureClient from './TemperatureClient'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getToolBySlug(params.slug)
  if (!tool) return {}
  return {
    title: `${tool.name} | Free Online Calculator`,
    description: tool.tagline,
    keywords: tool.keywords,
  }
}

export default function ToolPage({ params }: Props) {
  const tool = getToolBySlug(params.slug)
  if (!tool) notFound()

  return (
    <ToolLayout tool={tool}>
      <TemperatureClient />
    </ToolLayout>
  )
}
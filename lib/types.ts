export interface ToolParam {
  name: string
  label: string
  type: 'number' | 'select' | 'text'
  unit?: string
  options?: { value: string; label: string }[]
  placeholder?: string
}

export interface FAQ {
  q: string
  a: string
}

export interface Tool {
  slug: string
  name: string
  tagline: string
  category: string
  keywords: string[]
  icon?: string
  params: ToolParam[]
  howToSteps: string[]
  faqs: FAQ[]
}
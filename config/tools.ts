import { Tool } from '@/lib/types'

export const tools: Tool[] = [
  {
    slug: 'temperature-converter',
    name: 'Temperature Converter',
    tagline: 'Convert between Celsius, Fahrenheit, and Kelvin instantly',
    category: 'Unit Conversion',
    keywords: ['temperature converter', 'celsius to fahrenheit', 'fahrenheit to celsius', 'kelvin converter', 'temperature calculator'],
    icon: '🌡️',
    params: [
      {
        name: 'value',
        label: 'Temperature Value',
        type: 'number',
        placeholder: 'Enter temperature',
      },
      {
        name: 'from',
        label: 'From Unit',
        type: 'select',
        options: [
          { value: 'celsius', label: 'Celsius (°C)' },
          { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
          { value: 'kelvin', label: 'Kelvin (K)' },
        ],
      },
      {
        name: 'to',
        label: 'To Unit',
        type: 'select',
        options: [
          { value: 'celsius', label: 'Celsius (°C)' },
          { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
          { value: 'kelvin', label: 'Kelvin (K)' },
        ],
      },
    ],
    howToSteps: [
      'Enter the temperature value you want to convert',
      'Select the source unit (Celsius, Fahrenheit, or Kelvin)',
      'Select the target unit',
      'The converted value appears instantly',
    ],
    faqs: [
      {
        q: 'How do I convert Celsius to Fahrenheit?',
        a: 'Multiply the Celsius value by 9/5, then add 32. For example, 100°C = (100 × 9/5) + 32 = 212°F.',
      },
      {
        q: 'What is absolute zero in different units?',
        a: 'Absolute zero is 0 K, which equals -273.15°C or -459.67°F. It is the lowest possible temperature.',
      },
      {
        q: 'How do I convert Fahrenheit to Kelvin?',
        a: 'First convert Fahrenheit to Celsius: (°F - 32) × 5/9, then add 273.15 to get Kelvin.',
      },
    ],
  },
]

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug)
}

export function getToolsByCategory(category: string): Tool[] {
  return tools.filter((t) => t.category === category)
}

export function getAllSlugs(): string[] {
  return tools.map((t) => t.slug)
}
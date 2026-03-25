'use client'

import { useState } from 'react'

type Unit = 'celsius' | 'fahrenheit' | 'kelvin'

function convert(value: number, from: Unit, to: Unit): number {
  if (from === to) return value
  let celsius: number
  switch (from) {
    case 'fahrenheit': celsius = (value - 32) * 5 / 9; break
    case 'kelvin': celsius = value - 273.15; break
    default: celsius = value
  }
  switch (to) {
    case 'fahrenheit': return celsius * 9 / 5 + 32
    case 'kelvin': return celsius + 273.15
    default: return celsius
  }
}

const unitLabels: Record<Unit, string> = {
  celsius: 'Celsius (°C)',
  fahrenheit: 'Fahrenheit (°F)',
  kelvin: 'Kelvin (K)',
}

export default function TemperatureClient() {
  const [value, setValue] = useState<string>('')
  const [from, setFrom] = useState<Unit>('celsius')
  const [to, setTo] = useState<Unit>('fahrenheit')

  const numVal = parseFloat(value)
  const result = !isNaN(numVal) ? convert(numVal, from, to) : null

  const units: Unit[] = ['celsius', 'fahrenheit', 'kelvin']

  return (
    <div className="bg-white border rounded-xl p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Temperature Value</label>
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter temperature"
          className="w-full border rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value as Unit)}
            className="w-full border rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {units.map((u) => <option key={u} value={u}>{unitLabels[u]}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value as Unit)}
            className="w-full border rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {units.map((u) => <option key={u} value={u}>{unitLabels[u]}</option>)}
          </select>
        </div>
      </div>
      {result !== null && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-500">Result</p>
          <p className="text-3xl font-bold text-blue-700">
            {result % 1 === 0 ? result : result.toFixed(4)} {to === 'celsius' ? '°C' : to === 'fahrenheit' ? '°F' : 'K'}
          </p>
        </div>
      )}
    </div>
  )
}
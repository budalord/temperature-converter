"use client"

import { useState } from 'react'

export default function FahrenheitToCelsiusClient() {
  const [fahrenheit, setFahrenheit] = useState('')

  const celsius = fahrenheit !== ''
    ? ((parseFloat(fahrenheit) - 32) * 5 / 9).toFixed(4)
    : ''

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Fahrenheit (°F)
        </label>
        <input
          type="number"
          value={fahrenheit}
          onChange={(e) => setFahrenheit(e.target.value)}
          placeholder="Enter temperature in °F"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      {celsius !== '' && (
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-gray-500 mb-1">Result</p>
          <p className="text-3xl font-bold text-blue-600">{celsius} °C</p>
          <p className="text-xs text-gray-400 mt-2">Formula: °C = (°F − 32) × 5/9</p>
        </div>
      )}
    </div>
  )
}
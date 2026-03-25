"use client"

import { useState } from 'react'

export default function CelsiusToFahrenheitClient() {
  const [celsius, setCelsius] = useState('')

  const fahrenheit = celsius !== ''
    ? (parseFloat(celsius) * 9 / 5 + 32).toFixed(4)
    : ''

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Celsius (°C)
        </label>
        <input
          type="number"
          value={celsius}
          onChange={(e) => setCelsius(e.target.value)}
          placeholder="Enter temperature in °C"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      {fahrenheit !== '' && (
        <div className="bg-orange-50 rounded-lg p-4">
          <p className="text-sm text-gray-500 mb-1">Result</p>
          <p className="text-3xl font-bold text-orange-600">{fahrenheit} °F</p>
          <p className="text-xs text-gray-400 mt-2">Formula: °F = °C × 9/5 + 32</p>
        </div>
      )}
    </div>
  )
}
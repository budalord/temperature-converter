"use client"

import { useState } from 'react'

export default function CelsiusToKelvinClient() {
  const [celsius, setCelsius] = useState('')

  const kelvin = celsius !== ''
    ? (parseFloat(celsius) + 273.15).toFixed(4)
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
      {kelvin !== '' && (
        <div className="bg-purple-50 rounded-lg p-4">
          <p className="text-sm text-gray-500 mb-1">Result</p>
          <p className="text-3xl font-bold text-purple-600">{kelvin} K</p>
          <p className="text-xs text-gray-400 mt-2">Formula: K = °C + 273.15</p>
        </div>
      )}
    </div>
  )
}
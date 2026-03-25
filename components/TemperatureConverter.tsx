"use client";

import { useState } from "react";

type Unit = "celsius" | "fahrenheit" | "kelvin";

interface ConversionResult {
  celsius: number;
  fahrenheit: number;
  kelvin: number;
}

function convert(value: number, from: Unit): ConversionResult {
  let celsius: number;
  switch (from) {
    case "celsius":
      celsius = value;
      break;
    case "fahrenheit":
      celsius = (value - 32) * (5 / 9);
      break;
    case "kelvin":
      celsius = value - 273.15;
      break;
  }
  return {
    celsius: parseFloat(celsius.toFixed(4)),
    fahrenheit: parseFloat((celsius * (9 / 5) + 32).toFixed(4)),
    kelvin: parseFloat((celsius + 273.15).toFixed(4)),
  };
}

const UNIT_LABELS: Record<Unit, string> = {
  celsius: "Celsius (°C)",
  fahrenheit: "Fahrenheit (°F)",
  kelvin: "Kelvin (K)",
};

const UNIT_SYMBOLS: Record<Unit, string> = {
  celsius: "°C",
  fahrenheit: "°F",
  kelvin: "K",
};

function getFormula(from: Unit, to: Unit): string {
  if (from === to) return "No conversion needed.";
  const formulas: Partial<Record<`${Unit}-${Unit}`, string>> = {
    "celsius-fahrenheit": "°F = (°C × 9/5) + 32",
    "celsius-kelvin": "K = °C + 273.15",
    "fahrenheit-celsius": "°C = (°F − 32) × 5/9",
    "fahrenheit-kelvin": "K = (°F − 32) × 5/9 + 273.15",
    "kelvin-celsius": "°C = K − 273.15",
    "kelvin-fahrenheit": "°F = (K − 273.15) × 9/5 + 32",
  };
  return formulas[`${from}-${to}`] ?? "";
}

export interface TemperatureConverterProps {
  defaultFrom?: Unit;
  defaultTo?: Unit;
}

export default function TemperatureConverter({
  defaultFrom = "celsius",
  defaultTo = "fahrenheit",
}: TemperatureConverterProps) {
  const [inputValue, setInputValue] = useState("");
  const [fromUnit, setFromUnit] = useState<Unit>(defaultFrom);
  const [toUnit, setToUnit] = useState<Unit>(defaultTo);

  const numericValue = parseFloat(inputValue);
  const isValid = inputValue !== "" && !isNaN(numericValue);
  const results = isValid ? convert(numericValue, fromUnit) : null;
  const outputValue = results ? results[toUnit] : null;
  const formula = getFormula(fromUnit, toUnit);

  const units: Unit[] = ["celsius", "fahrenheit", "kelvin"];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm max-w-lg w-full mx-auto">
      <div className="flex flex-col gap-4">
        {/* Input row */}
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-500 mb-1">Value</label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter temperature"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="w-44">
            <label className="block text-xs font-medium text-gray-500 mb-1">From</label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value as Unit)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {units.map((u) => (
                <option key={u} value={u}>{UNIT_LABELS[u]}</option>
              ))}
            </select>
          </div>
        </div>

        {/* To selector */}
        <div className="w-44">
          <label className="block text-xs font-medium text-gray-500 mb-1">To</label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value as Unit)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {units.map((u) => (
              <option key={u} value={u}>{UNIT_LABELS[u]}</option>
            ))}
          </select>
        </div>

        {/* Result */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-4 min-h-[64px] flex items-center">
          {isValid && outputValue !== null ? (
            <p className="text-2xl font-bold text-blue-700">
              {outputValue} {UNIT_SYMBOLS[toUnit]}
            </p>
          ) : (
            <p className="text-gray-400 text-sm">Result will appear here</p>
          )}
        </div>

        {/* All units */}
        {results && (
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            {units.map((u) => (
              <div key={u} className="bg-gray-50 rounded-lg py-2 px-1">
                <p className="text-gray-500 text-xs">{UNIT_LABELS[u]}</p>
                <p className="font-semibold text-gray-800 mt-0.5">{results[u]}</p>
              </div>
            ))}
          </div>
        )}

        {/* Formula */}
        {formula && fromUnit !== toUnit && (
          <div className="text-xs text-gray-500 bg-gray-50 rounded-lg px-4 py-2 font-mono">
            Formula: {formula}
          </div>
        )}
      </div>
    </div>
  );
}
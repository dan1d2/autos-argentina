'use client'

import { useState, useEffect } from 'react'
import { getAllVehicles, calculateBluePrice, calculatePriceWithTaxes } from '../data/vehicles'
import { DollarSign, TrendingUp, Calculator, AlertTriangle, Download, RefreshCw } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

export default function PricesPage() {
  const vehicles = getAllVehicles()
  const [blueRate, setBlueRate] = useState(1250)
  const [taxRate, setTaxRate] = useState(0.46) // 46% total de impuestos
  const [selectedVehicle, setSelectedVehicle] = useState<string>('volkswagen-amarok')

  // Datos históricos del dólar blue (ejemplo)
  const blueHistory = [
    { date: '2024-01', rate: 1000 },
    { date: '2024-04', rate: 1050 },
    { date: '2024-07', rate: 1150 },
    { date: '2024-10', rate: 1200 },
    { date: '2025-01', rate: 1250 },
    { date: '2025-04', rate: 1300 },
    { date: '2025-07', rate: 1350 },
    { date: '2025-10', rate: 1400 },
    { date: '2026-01', rate: 1450 },
    { date: '2026-03', rate: 1500 },
  ]

  const selectedVehicleObj = vehicles.find(v => v.id === selectedVehicle)
  const latestVersion = selectedVehicleObj?.versions[selectedVehicleObj.versions.length - 1]

  // Calcular precios
  const basePriceUSD = latestVersion ? calculateBluePrice(latestVersion.priceARS, blueRate) : 0
  const priceWithTaxes = latestVersion ? calculatePriceWithTaxes(latestVersion.priceARS) : 0
  const priceWithTaxesUSD = latestVersion ? calculateBluePrice(priceWithTaxes, blueRate) : 0

  // Calcular diferencia por cambio en dólar blue
  const calculatePriceImpact = (rateChange: number) => {
    if (!latestVersion) return { ars: 0, usd: 0, difference: 0 }
    const newRate = blueRate + rateChange
    const newPriceUSD = calculateBluePrice(latestVersion.priceARS, newRate)
    return {
      ars: latestVersion.priceARS,
      usd: newPriceUSD,
      difference: newPriceUSD - basePriceUSD
    }
  }

  const impactPlus100 = calculatePriceImpact(100)
  const impactMinus100 = calculatePriceImpact(-100)

  // Datos para gráfico de impacto
  const impactData = [
    { rate: blueRate - 200, price: latestVersion ? calculateBluePrice(latestVersion.priceARS, blueRate - 200) : 0 },
    { rate: blueRate - 100, price: latestVersion ? calculateBluePrice(latestVersion.priceARS, blueRate - 100) : 0 },
    { rate: blueRate, price: basePriceUSD },
    { rate: blueRate + 100, price: latestVersion ? calculateBluePrice(latestVersion.priceARS, blueRate + 100) : 0 },
    { rate: blueRate + 200, price: latestVersion ? calculateBluePrice(latestVersion.priceARS, blueRate + 200) : 0 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">
            Análisis de precios en dólar blue
          </h1>
          <p className="text-xl opacity-90">
            Calculá cómo afecta el dólar blue a los precios de autos y camionetas. 
            Incluye impuestos y simulación de escenarios.
          </p>
        </div>
      </div>

      {/* Calculadora interactiva */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Panel izquierdo - Controles */}
          <div className="lg:w-1/3 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calculator className="h-6 w-6 mr-2 text-argentina-blue" />
                Calculadora
              </h2>
              
              {/* Selector de vehículo */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seleccioná un vehículo
                </label>
                <select
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-argentina-blue focus:border-transparent"
                >
                  {vehicles.map(vehicle => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.brand} {vehicle.model} ({vehicle.currentYear})
                    </option>
                  ))}
                </select>
              </div>

              {/* Ajuste de dólar blue */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Dólar blue
                  </label>
                  <div className="text-2xl font-bold text-green-600">
                    ${blueRate.toLocaleString('es-AR')}
                  </div>
                </div>
                <input
                  type="range"
                  min="800"
                  max="2000"
                  step="10"
                  value={blueRate}
                  onChange={(e) => setBlueRate(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>$800</span>
                  <span>$1,500</span>
                  <span>$2,000</span>
                </div>
                <div className="flex space-x-2 mt-4">
                  <button
                    onClick={() => setBlueRate(prev => Math.max(800, prev - 50))}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg transition-colors"
                  >
                    - $50
                  </button>
                  <button
                    onClick={() => setBlueRate(1250)}
                    className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-700 py-2 rounded-lg transition-colors"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => setBlueRate(prev => Math.min(2000, prev + 50))}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg transition-colors"
                  >
                    + $50
                  </button>
                </div>
              </div>

              {/* Ajuste de impuestos */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Impuestos totales
                  </label>
                  <div className="text-xl font-bold text-red-600">
                    {(taxRate * 100).toFixed(0)}%
                  </div>
                </div>
                <input
                  type="range"
                  min="0.30"
                  max="0.60"
                  step="0.01"
                  value={taxRate}
                  onChange={(e) => setTaxRate(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>30%</span>
                  <span>45%</span>
                  <span>60%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Panel derecho - Resultados */}
          <div className="lg:w-2/3">
            {selectedVehicleObj && latestVersion && (
              <div className="space-y-6">
                {/* Resumen del vehículo */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {selectedVehicleObj.brand} {selectedVehicleObj.model}
                      </h3>
                      <p className="text-gray-600">
                        {selectedVehicleObj.category.toUpperCase()} • Versión {latestVersion.year}
                      </p>
                    </div>
                    {selectedVehicleObj.sameSince && (
                      <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                        Misma desde {selectedVehicleObj.sameSince}
                      </div>
                    )}
                  </div>

                  {/* Precios */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Precio base en ARS</div>
                      <div className="text-3xl font-bold text-gray-900">
                        ${latestVersion.priceARS.toLocaleString('es-AR')}
                      </div>
                      <div className="text-sm text-gray-600 mt-2">
                        Precio de lista oficial
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Precio base en USD</div>
                      <div className="text-3xl font-bold text-green-600">
                        USD {basePriceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                      </div>
                      <div className="text-sm text-gray-600 mt-2">
                        Al dólar blue ${blueRate}
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Con impuestos (ARS)</div>
                      <div className="text-3xl font-bold text-red-600">
                        ${priceWithTaxes.toLocaleString('es-AR')}
                      </div>
                      <div className="text-sm text-gray-600 mt-2">
                        +{(taxRate * 100).toFixed(0)}% de impuestos
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Con impuestos (USD)</div>
                      <div className="text-3xl font-bold text-orange-600">
                        USD {priceWithTaxesUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                      </div>
                      <div className="text-sm text-gray-600 mt-2">
                        Precio final al blue
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gráfico de impacto */}
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Impacto del dólar blue en el precio
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={impactData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis 
                          dataKey="rate" 
                          stroke="#6b7280"
                          tickFormatter={(value) => `$${value}`}
                        />
                        <YAxis 
                          stroke="#6b7280"
                          tickFormatter={(value) => `USD ${value.toLocaleString('es-AR', { minimumFractionDigits: 0 })}`}
                        />
                        <Tooltip 
                          formatter={(value: number) => [`USD ${value.toLocaleString('es-AR', { minimumFractionDigits: 0 })}`, 'Precio']}
                          labelFormatter={(label) => `Dólar blue: $${label}`}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="price" 
                          stroke="#3b82f6" 
                          fill="#3b82f6"
                          fillOpacity={0.2}
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Escenarios */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <AlertTriangle className="h-6 w-6 mr-2 text-yellow-600" />
          Escenarios de variación del dólar blue
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-red-800 font-semibold">Escenario pesimista</div>
              <div className="text-2xl font-bold text-red-600">
                ${(blueRate + 100).toLocaleString('es-AR')}
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Precio base:</span>
                <span className="font-semibold">
                  USD {impactPlus100.usd.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Diferencia:</span>
                <span className="font-semibold text-red-600">
                  -USD {Math.abs(impactPlus100.difference).toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </span>
              </div>
              <div className="text-sm text-red-700 mt-4">
                💡 El auto se encarece {Math.abs(impactPlus100.difference).toLocaleString('es-AR', { minimumFractionDigits: 0 })} USD
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-blue-800 font-semibold">Escenario actual</div>
              <div className="text-2xl font-bold text-blue-600">
                ${blueRate.toLocaleString('es-AR')}
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Precio base:</span>
                <span className="font-semibold">
                  USD {basePriceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Con impuestos:</span>
                <span className="font-semibold">
                  USD {priceWithTaxesUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </span>
              </div>
              <div className="text-sm text-blue-700 mt-4">
                💡 Precio de referencia para la compra
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-green-800 font-semibold">Escenario optimista</div>
              <div className="text-2xl font-bold text-green-600">
                ${(blueRate - 100).toLocaleString('es-AR')}
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Precio base:</span>
                <span className="font-semibold">
                  USD {impactMinus100.usd.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Diferencia:</span>
                <span className="font-semibold text-green-600">
                  +USD {impactMinus100.difference.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </span>
              </div>
              <div className="text-sm text-green-700 mt-4">
                💡 El auto abarata {impactMinus100.difference.toLocaleString('es-AR', { minimumFractionDigits: 0 })} USD
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Evolución histórica del dólar blue */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <TrendingUp className="h-6 w-6 mr-2 text-argentina-blue" />
          Evolución histórica del dólar blue
        </h2>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={blueHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
              />
              <YAxis 
                stroke="#6b7280"
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                formatter={(value: number) => [`$${value}`, 'Dólar blue']}
                labelFormatter={(label) => `Fecha: ${label}`}
              />
              <Line 
                type="monotone" 
                dataKey="rate" 
                stroke="#10b981" 
                strokeWidth={3}
                name="Dólar blue"
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-2">📈 Tasa de crecimiento</h4>
            <div className="text-3xl font-bold text-green-600">
              {((blueHistory[blueHistory.length - 1].rate / blueHistory[0].rate - 1) * 100).toFixed(1)}%
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Incremento en los últimos {blueHistory.length} meses
            </p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-2">📊 Promedio mensual</h4>
            <div className="text-3xl font-bold text-blue-600">
              ${(blueHistory.reduce((sum, item) => sum + item.rate, 0) / blueHistory.length).toFixed(0)}
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Valor promedio en el período analizado
            </p>
          </div>
        </div>
      </div>

      {/* CTA de descarga */}
      <div className="text-center bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-12 text-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            ¿Querés estos cálculos para tu negocio?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Podemos generar reportes personalizados, alertas de precios y 
            dashboards para seguimiento del mercado automotor argentino.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-argentina-yellow text-gray-900 font-semibold px-8 py-3 rounded-lg hover:bg-yellow-500 transition-colors flex items-center justify-center">
              <Download className="h-5 w-5 mr-2" />
              Descargar reporte PDF
            </button>
            <button className="bg-white text-gray-900 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center">
              <RefreshCw className="h-5 w-5 mr-2" />
              Simular otro escenario
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
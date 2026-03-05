'use client'

import { useState } from 'react'
import { getAllVehicles, calculateBluePrice, calculatePriceWithTaxes } from '../data/vehicles'
import { Car, TrendingUp, DollarSign, BarChart3, Filter } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function ComparePage() {
  const vehicles = getAllVehicles()
  const blueRate = 1250
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([
    'volkswagen-amarok', 
    'toyota-hilux',
    'ford-ranger'
  ])
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const filteredVehicles = vehicles.filter(vehicle => 
    categoryFilter === 'all' || vehicle.category === categoryFilter
  )

  const selectedVehicleData = filteredVehicles.filter(vehicle => 
    selectedVehicles.includes(vehicle.id)
  )

  // Datos para gráfico de precios
  const priceComparisonData = selectedVehicleData.map(vehicle => {
    const latestVersion = vehicle.versions[vehicle.versions.length - 1]
    return {
      name: `${vehicle.brand} ${vehicle.model}`,
      priceARS: latestVersion.priceARS,
      priceUSD: calculateBluePrice(latestVersion.priceARS, blueRate),
      priceWithTaxes: calculatePriceWithTaxes(latestVersion.priceARS),
      yearsSame: vehicle.sameSince ? vehicle.currentYear - vehicle.sameSince : 0,
      relaunches: vehicle.totalRelaunches || 0
    }
  })

  // Datos para gráfico de evolución
  const evolutionData = selectedVehicleData.flatMap(vehicle => 
    vehicle.versions.map(version => ({
      vehicle: `${vehicle.brand} ${vehicle.model}`,
      year: version.year,
      price: version.priceARS,
      priceUSD: calculateBluePrice(version.priceARS, blueRate)
    }))
  )

  const toggleVehicle = (id: string) => {
    setSelectedVehicles(prev => 
      prev.includes(id) 
        ? prev.filter(vId => vId !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">
            Compará vehículos lado a lado
          </h1>
          <p className="text-xl opacity-90">
            Analizá diferencias reales entre modelos, precios en dólar blue y 
            descubrí qué fabricante hace los cambios más significativos.
          </p>
        </div>
      </div>

      {/* Filtros y selección */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Filter className="h-6 w-6 mr-2 text-argentina-blue" />
              Seleccioná vehículos para comparar
            </h2>
            <p className="text-gray-600">
              Máximo 4 vehículos para una comparación clara
            </p>
          </div>
          
          <div className="flex space-x-4">
            <div className="bg-gray-100 px-4 py-2 rounded-lg">
              <div className="text-sm text-gray-600">Seleccionados</div>
              <div className="text-xl font-bold text-argentina-blue">
                {selectedVehicles.length} / 4
              </div>
            </div>
          </div>
        </div>

        {/* Filtros por categoría */}
        <div className="mt-6">
          <div className="flex space-x-2 mb-4">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-4 py-2 rounded-lg ${
                categoryFilter === 'all' 
                  ? 'bg-argentina-blue text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setCategoryFilter('pickup')}
              className={`px-4 py-2 rounded-lg ${
                categoryFilter === 'pickup' 
                  ? 'bg-argentina-blue text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pickups
            </button>
            <button
              onClick={() => setCategoryFilter('suv')}
              className={`px-4 py-2 rounded-lg ${
                categoryFilter === 'suv' 
                  ? 'bg-argentina-blue text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              SUVs
            </button>
          </div>

          {/* Grid de vehículos para seleccionar */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredVehicles.map((vehicle) => {
              const isSelected = selectedVehicles.includes(vehicle.id)
              const latestVersion = vehicle.versions[vehicle.versions.length - 1]
              
              return (
                <button
                  key={vehicle.id}
                  onClick={() => toggleVehicle(vehicle.id)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-argentina-blue bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                  disabled={!isSelected && selectedVehicles.length >= 4}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Car className={`h-5 w-5 ${
                        isSelected ? 'text-argentina-blue' : 'text-gray-500'
                      }`} />
                      <span className="font-semibold text-gray-900">
                        {vehicle.brand}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="bg-argentina-blue text-white text-xs px-2 py-1 rounded-full">
                        Seleccionado
                      </div>
                    )}
                  </div>
                  
                  <div className="text-left">
                    <h4 className="font-bold text-lg text-gray-900">
                      {vehicle.model}
                    </h4>
                    <p className="text-sm text-gray-600 mb-3">
                      {vehicle.category.toUpperCase()} • {vehicle.firstYear}-{vehicle.currentYear}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Precio base:</span>
                        <span className="font-semibold">
                          ${latestVersion.priceARS.toLocaleString('es-AR')}
                        </span>
                      </div>
                      {vehicle.sameSince && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Mismo desde:</span>
                          <span className="font-semibold text-red-600">
                            {vehicle.sameSince}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Comparación de precios */}
      {selectedVehicleData.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <BarChart3 className="h-6 w-6 mr-2 text-argentina-blue" />
            Comparación de precios
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Gráfico de barras */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Precios base (ARS)
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={priceComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="name" 
                      stroke="#6b7280"
                      angle={-45}
                      textAnchor="end"
                      height={60}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      tickFormatter={(value) => `$${value.toLocaleString('es-AR', { minimumFractionDigits: 0 })}`}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`$${value.toLocaleString('es-AR')}`, 'Precio']}
                    />
                    <Bar 
                      dataKey="priceARS" 
                      fill="#3b82f6" 
                      name="Precio base (ARS)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Gráfico de evolución */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Evolución de precios
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={priceComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="name" 
                      stroke="#6b7280"
                      angle={-45}
                      textAnchor="end"
                      height={60}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      tickFormatter={(value) => `${value} años`}
                    />
                    <Tooltip />
                    <Bar 
                      dataKey="yearsSame" 
                      fill="#ef4444" 
                      name="Años sin cambios"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar 
                      dataKey="relaunches" 
                      fill="#f59e0b" 
                      name="Relanzamientos"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabla comparativa */}
      {selectedVehicleData.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="h-6 w-6 mr-2 text-argentina-blue" />
            Tabla comparativa detallada
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Vehículo</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Precio base</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Precio USD</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Con impuestos</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Mismo desde</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Relanzamientos</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Versiones</th>
                </tr>
              </thead>
              <tbody>
                {selectedVehicleData.map((vehicle) => {
                  const latestVersion = vehicle.versions[vehicle.versions.length - 1]
                  const priceUSD = calculateBluePrice(latestVersion.priceARS, blueRate)
                  const priceWithTaxes = calculatePriceWithTaxes(latestVersion.priceARS)
                  const priceWithTaxesUSD = calculateBluePrice(priceWithTaxes, blueRate)
                  
                  return (
                    <tr 
                      key={vehicle.id} 
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">
                        <div className="font-bold text-gray-900">
                          {vehicle.brand} {vehicle.model}
                        </div>
                        <div className="text-sm text-gray-600">
                          {vehicle.category.toUpperCase()} • {vehicle.firstYear}-{vehicle.currentYear}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-gray-900">
                          ${latestVersion.priceARS.toLocaleString('es-AR')}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-gray-700">
                          USD {priceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-red-600">
                          ${priceWithTaxes.toLocaleString('es-AR')}
                        </div>
                        <div className="text-sm text-gray-600">
                          USD {priceWithTaxesUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {vehicle.sameSince ? (
                          <div>
                            <div className="font-semibold text-red-600">
                              {vehicle.sameSince}
                            </div>
                            <div className="text-sm text-gray-600">
                              ({vehicle.currentYear - vehicle.sameSince} años)
                            </div>
                          </div>
                        ) : (
                          <div className="text-gray-500">-</div>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-argentina-blue">
                          {vehicle.totalRelaunches || 0}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium">
                          {vehicle.versions.length}
                        </div>
                        <div className="text-sm text-gray-600">
                          Última: {latestVersion.year}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Análisis comparativo */}
      {selectedVehicleData.length >= 2 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-yellow-800 mb-4">
            📊 Análisis comparativo
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mejor relación precio/antigüedad */}
            <div className="bg-white rounded-lg p-4 border border-yellow-200">
              <h3 className="font-semibold text-gray-900 mb-2">
                🏆 Mejor relación precio/antigüedad
              </h3>
              {(() => {
                const bestValue = selectedVehicleData.reduce((best, current) => {
                  const currentLatest = current.versions[current.versions.length - 1]
                  const currentYears = current.currentYear - (current.sameSince || current.firstYear)
                  const currentPricePerYear = currentLatest.priceARS / currentYears
                  const bestLatest = best.versions[best.versions.length - 1]
                  const bestYears = best.currentYear - (best.sameSince || best.firstYear)
                  const bestPricePerYear = bestLatest.priceARS / bestYears
                  
                  return currentPricePerYear < bestPricePerYear ? current : best
                })
                
                const bestLatest = bestValue.versions[bestValue.versions.length - 1]
                const bestYears = bestValue.currentYear - (bestValue.sameSince || bestValue.firstYear)
                const pricePerYear = bestLatest.priceARS / bestYears
                
                return (
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-2">
                      {bestValue.brand} {bestValue.model}
                    </div>
                    <p className="text-gray-700">
                      Ofrece mejor valor considerando que lleva {bestYears} años 
                      con cambios mínimos a un precio de ${bestLatest.priceARS.toLocaleString('es-AR')}
                    </p>
                    <div className="mt-2 text-sm text-gray-600">
                      ${pricePerYear.toLocaleString('es-AR', { minimumFractionDigits: 0 })} por año de antigüedad
                    </div>
                  </div>
                )
              })()}
            </div>

            {/* Peor relación precio/antigüedad */}
            <div className="bg-white rounded-lg p-4 border border-yellow-200">
              <h3 className="font-semibold text-gray-900 mb-2">
                ⚠️ Peor relación precio/antigüedad
              </h3>
              {(() => {
                const worstValue = selectedVehicleData.reduce((worst, current) => {
                  const currentLatest = current.versions[current.versions.length - 1]
                  const currentYears = current.currentYear - (current.sameSince || current.firstYear)
                  const currentPricePerYear = currentLatest.priceARS / currentYears
                  const worstLatest = worst.versions[worst.versions.length - 1]
                  const worstYears = worst.currentYear - (worst.sameSince || worst.firstYear)
                  const worstPricePerYear = worstLatest.priceARS / worstYears
                  
                  return currentPricePerYear > worstPricePerYear ? current : worst
                })
                
                const worstLatest = worstValue.versions[worstValue.versions.length - 1]
                const worstYears = worstValue.currentYear - (worstValue.sameSince || worstValue.firstYear)
                const pricePerYear = worstLatest.priceARS / worstYears
                
                return (
                  <div>
                    <div className="text-2xl font-bold text-red-600 mb-2">
                      {worstValue.brand} {worstValue.model}
                    </div>
                    <p className="text-gray-700">
                      Menor valor considerando que lleva {worstYears} años 
                      con cambios mínimos a un precio de ${worstLatest.priceARS.toLocaleString('es-AR')}
                    </p>
                    <div className="mt-2 text-sm text-gray-600">
                      ${pricePerYear.toLocaleString('es-AR', { minimumFractionDigits: 0 })} por año de antigüedad
                    </div>
                  </div>
                )
              })()}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-yellow-200">
            <h3 className="font-semibold text-yellow-800 mb-3">
              💡 Conclusión general
            </h3>
            <p className="text-yellow-700">
              La comparación muestra cómo los fabricantes mantienen vehículos con la misma 
              plataforma básica por años mientras aumentan los precios consistentemente. 
              Los "relanzamientos" suelen ser cambios cosméticos y tecnológicos, 
              no mejoras estructurales significativas.
            </p>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="text-center bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">
          ¿Querés comparar otros vehículos?
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          Sugerinos qué combinación de autos o camionetas analizar. 
          ¡Podemos agregar más datos y métricas personalizadas!
        </p>
        <button className="bg-argentina-yellow text-gray-900 font-semibold px-8 py-3 rounded-lg hover:bg-yellow-500 transition-colors text-lg">
          Proponer nueva comparación
        </button>
      </div>
    </div>
  )
}
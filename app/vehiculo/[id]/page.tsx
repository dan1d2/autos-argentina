'use client'

import { notFound } from 'next/navigation'
import { getVehicleById, calculateBluePrice, calculatePriceWithTaxes } from '../../data/vehicles'
import { 
  Car, Calendar, DollarSign, TrendingUp, Zap, 
  Settings, Fuel, Users, Shield, ArrowRightLeft 
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface VehicleDetailPageProps {
  params: {
    id: string
  }
}

export default function VehicleDetailPage({ params }: VehicleDetailPageProps) {
  const vehicle = getVehicleById(params.id)
  const blueRate = 1250

  if (!vehicle) {
    notFound()
  }

  // Preparar datos para el gráfico
  const priceData = vehicle.versions.map(version => ({
    year: version.year,
    priceARS: version.priceARS,
    priceUSD: calculateBluePrice(version.priceARS, blueRate),
    priceWithTaxes: calculatePriceWithTaxes(version.priceARS),
    priceWithTaxesUSD: calculateBluePrice(calculatePriceWithTaxes(version.priceARS), blueRate)
  }))

  const latestVersion = vehicle.versions[vehicle.versions.length - 1]
  const basePriceUSD = calculateBluePrice(latestVersion.priceARS, blueRate)
  const priceWithTaxes = calculatePriceWithTaxes(latestVersion.priceARS)
  const priceWithTaxesUSD = calculateBluePrice(priceWithTaxes, blueRate)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              {vehicle.brand} {vehicle.model}
            </h1>
            <p className="text-xl opacity-90">
              {vehicle.category.toUpperCase()} • {vehicle.firstYear}-{vehicle.currentYear}
            </p>
            {vehicle.sameSince && (
              <div className="mt-4 inline-flex items-center space-x-2 bg-red-900/50 px-4 py-2 rounded-lg">
                <Shield className="h-5 w-5" />
                <span className="font-semibold">
                  Misma plataforma desde {vehicle.sameSince} ({vehicle.currentYear - vehicle.sameSince} años)
                </span>
              </div>
            )}
          </div>
          <div className="mt-4 md:mt-0 text-right">
            <div className="text-5xl font-bold text-argentina-yellow">
              ${latestVersion.priceARS.toLocaleString('es-AR')}
            </div>
            <div className="text-lg opacity-90">
              Precio base • USD {basePriceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna izquierda - Información */}
        <div className="lg:col-span-2 space-y-8">
          {/* Gráfico de precios */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="h-6 w-6 mr-2 text-argentina-blue" />
              Evolución de precios
            </h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="year" 
                    stroke="#6b7280"
                    tick={{ fill: '#6b7280' }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    tick={{ fill: '#6b7280' }}
                    tickFormatter={(value) => `$${value.toLocaleString('es-AR', { minimumFractionDigits: 0 })}`}
                  />
                  <Tooltip 
                    formatter={(value: number) => [`$${value.toLocaleString('es-AR')}`, 'Precio']}
                    labelFormatter={(label) => `Año: ${label}`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="priceARS" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    name="Precio base (ARS)"
                    dot={{ r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="priceWithTaxes" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Con impuestos (ARS)"
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              <p>
                💡 <strong>Observación:</strong> Los precios aumentan consistentemente mientras 
                el vehículo mantiene la misma plataforma básica. 
                {vehicle.totalRelaunches && ` Se relanzó ${vehicle.totalRelaunches} veces con cambios mínimos.`}
              </p>
            </div>
          </div>

          {/* Comparación de versiones */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <ArrowRightLeft className="h-6 w-6 mr-2 text-argentina-blue" />
              Comparación de versiones
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Año</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Versión</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Precio ARS</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Precio USD</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Cambios principales</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicle.versions.map((version, index) => {
                    const versionPriceUSD = calculateBluePrice(version.priceARS, blueRate)
                    return (
                      <tr 
                        key={version.year} 
                        className={`border-b border-gray-100 hover:bg-gray-50 ${
                          index === vehicle.versions.length - 1 ? 'bg-blue-50' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="font-bold text-gray-900">{version.year}</div>
                          {index === 0 && <div className="text-xs text-gray-500">Primera versión</div>}
                          {index === vehicle.versions.length - 1 && <div className="text-xs text-blue-600">Actual</div>}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-900">{version.name}</div>
                          {version.engine && (
                            <div className="text-sm text-gray-600">{version.engine}</div>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-gray-900">
                            ${version.priceARS.toLocaleString('es-AR')}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-gray-700">
                            USD {versionPriceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <ul className="space-y-1">
                            {version.changes.slice(0, 2).map((change, i) => (
                              <li key={i} className="text-sm text-gray-700">
                                • {change}
                              </li>
                            ))}
                            {version.changes.length > 2 && (
                              <li className="text-sm text-gray-500">
                                +{version.changes.length - 2} cambios más
                              </li>
                            )}
                          </ul>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Columna derecha - Sidebar */}
        <div className="space-y-6">
          {/* Resumen de precios */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-green-600" />
              Resumen de precios
            </h3>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">Precio base</div>
                <div className="text-2xl font-bold text-gray-900">
                  ${latestVersion.priceARS.toLocaleString('es-AR')}
                </div>
                <div className="text-sm text-gray-600">
                  USD {basePriceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="text-sm text-gray-600 mb-1">Con impuestos</div>
                <div className="text-2xl font-bold text-red-600">
                  ${priceWithTaxes.toLocaleString('es-AR')}
                </div>
                <div className="text-sm text-gray-600">
                  USD {priceWithTaxesUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-2">Impuestos incluidos:</div>
                <ul className="space-y-1 text-sm">
                  <li className="flex justify-between">
                    <span className="text-gray-700">IVA (21%)</span>
                    <span className="font-medium">${(latestVersion.priceARS * 0.21).toLocaleString('es-AR')}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-700">Imp. Interno (20%)</span>
                    <span className="font-medium">${(latestVersion.priceARS * 0.20).toLocaleString('es-AR')}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-700">Ing. Brutos (3%)</span>
                    <span className="font-medium">${(latestVersion.priceARS * 0.03).toLocaleString('es-AR')}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-700">Tasa Municipal (2%)</span>
                    <span className="font-medium">${(latestVersion.priceARS * 0.02).toLocaleString('es-AR')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Especificaciones */}
          {latestVersion.engine && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Settings className="h-5 w-5 mr-2 text-argentina-blue" />
                Especificaciones
              </h3>
              <div className="space-y-3">
                {latestVersion.engine && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Fuel className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700">Motor</span>
                    </div>
                    <span className="font-medium">{latestVersion.engine}</span>
                  </div>
                )}
                {latestVersion.power && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Zap className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700">Potencia</span>
                    </div>
                    <span className="font-medium">{latestVersion.power}</span>
                  </div>
                )}
                {latestVersion.transmission && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Settings className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700">Transmisión</span>
                    </div>
                    <span className="font-medium">{latestVersion.transmission}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Análisis */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-yellow-800 mb-3">
              🔍 Análisis del vehículo
            </h3>
            <div className="space-y-3">
              {vehicle.sameSince && (
                <div className="text-yellow-800">
                  <div className="font-semibold">Misma plataforma desde:</div>
                  <div className="text-2xl font-bold">{vehicle.sameSince}</div>
                  <div className="text-sm">
                    ({vehicle.currentYear - vehicle.sameSince} años sin cambios estructurales)
                  </div>
                </div>
              )}
              
              {vehicle.totalRelaunches && (
                <div className="text-yellow-800">
                  <div className="font-semibold">Relanzamientos:</div>
                  <div className="text-2xl font-bold">{vehicle.totalRelaunches}</div>
                  <div className="text-sm">
                    veces presentado como "nueva versión"
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-yellow-200">
                <p className="text-sm text-yellow-700">
                  💡 <strong>Conclusión:</strong> Este vehículo mantiene su esencia básica 
                  mientras aumenta de precio consistentemente. Los cambios entre versiones 
                  son principalmente cosméticos y tecnológicos, no estructurales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
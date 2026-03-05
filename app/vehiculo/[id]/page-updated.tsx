'use client'

import { notFound } from 'next/navigation'
import { useState } from 'react'
import { getVehicleById, calculateBluePrice, calculatePriceWithTaxes } from '../../data/vehicles'
import { 
  Car, Calendar, DollarSign, TrendingUp, Zap, 
  Settings, Fuel, Users, Shield, ArrowRightLeft,
  Filter, Image as ImageIcon, Calculator
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import TrimLevelFilter from '../../components/TrimLevelFilter'
import PhotoGallery from '../../components/PhotoGallery'
import PriceCalculator from '../../components/PriceCalculator'

interface VehicleDetailPageProps {
  params: {
    id: string
  }
}

export default function VehicleDetailPage({ params }: VehicleDetailPageProps) {
  const vehicle = getVehicleById(params.id)
  const blueRate = 1400 // Updated blue dollar rate

  if (!vehicle) {
    notFound()
  }

  // Get unique trim levels from versions
  const allTrims = Array.from(new Set(
    vehicle.versions
      .map(v => v.versionType || 'standard')
      .filter(Boolean)
  )).map(trim => {
    // Map internal trim names to display names
    const displayNames: Record<string, string> = {
      'trendline': 'Trendline',
      'highline': 'Highline',
      'extreme': 'Extreme',
      'sport': 'Sport',
      'custom': 'Custom',
      'standard': 'Standard'
    }
    return displayNames[trim] || trim.charAt(0).toUpperCase() + trim.slice(1)
  })

  // State for active trims
  const [activeTrims, setActiveTrims] = useState<string[]>(['Trendline', 'Highline'])

  // Filter versions based on active trims
  const filteredVersions = vehicle.versions.filter(version => {
    const versionTrim = version.versionType || 'standard'
    const displayName = versionTrim === 'trendline' ? 'Trendline' : 
                       versionTrim === 'highline' ? 'Highline' : 
                       versionTrim === 'extreme' ? 'Extreme' : 
                       versionTrim.charAt(0).toUpperCase() + versionTrim.slice(1)
    return activeTrims.includes(displayName)
  })

  // Prepare data for chart (filtered by active trims)
  const priceData = filteredVersions.map(version => ({
    year: version.year,
    trim: version.versionType === 'trendline' ? 'Trendline' : 
          version.versionType === 'highline' ? 'Highline' : 
          version.versionType || 'Standard',
    priceARS: version.priceARS,
    priceUSD: calculateBluePrice(version.priceARS, blueRate),
    priceWithTaxes: calculatePriceWithTaxes(version.priceARS),
    priceWithTaxesUSD: calculateBluePrice(calculatePriceWithTaxes(version.priceARS), blueRate)
  }))

  // Get latest version for each active trim
  const latestVersions = activeTrims.map(trim => {
    const versionsForTrim = filteredVersions.filter(v => {
      const versionTrim = v.versionType || 'standard'
      const displayName = versionTrim === 'trendline' ? 'Trendline' : 
                         versionTrim === 'highline' ? 'Highline' : 
                         versionTrim === 'extreme' ? 'Extreme' : 
                         versionTrim.charAt(0).toUpperCase() + versionTrim.slice(1)
      return displayName === trim
    })
    return versionsForTrim[versionsForTrim.length - 1]
  }).filter(Boolean)

  const latestVersion = latestVersions[0] || vehicle.versions[vehicle.versions.length - 1]
  const basePriceUSD = calculateBluePrice(latestVersion.priceARS, blueRate)
  const priceWithTaxes = calculatePriceWithTaxes(latestVersion.priceARS)
  const priceWithTaxesUSD = calculateBluePrice(priceWithTaxes, blueRate)

  // Photo URLs for Amarok (placeholder - would be real URLs in production)
  const amarokPhotos = [
    { 
      id: '1', 
      url: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800', 
      alt: 'Volkswagen Amarok Trendline 2025 - Vista frontal',
      year: 2025, 
      trim: 'Trendline',
      angle: 'front' as const
    },
    { 
      id: '2', 
      url: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=800', 
      alt: 'Volkswagen Amarok Highline 2025 - Vista lateral',
      year: 2025, 
      trim: 'Highline',
      angle: 'side' as const
    },
    { 
      id: '3', 
      url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800', 
      alt: 'Volkswagen Amarok Trendline 2024 - Interior',
      year: 2024, 
      trim: 'Trendline',
      angle: 'interior' as const
    },
    { 
      id: '4', 
      url: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800', 
      alt: 'Volkswagen Amarok Highline 2024 - Detalle motor',
      year: 2024, 
      trim: 'Highline',
      angle: 'detail' as const
    },
    { 
      id: '5', 
      url: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=800', 
      alt: 'Volkswagen Amarok Final Edition 2023 - Vista trasera',
      year: 2023, 
      trim: 'Final Edition',
      angle: 'rear' as const,
      isFeatured: true
    },
  ]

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
            <div className="text-sm text-gray-300 mt-1">
              Dólar blue: $1,400 ARS/USD (actualizado)
            </div>
          </div>
        </div>
      </div>

      {/* Trim Level Filter */}
      <TrimLevelFilter
        availableTrims={allTrims}
        activeTrims={activeTrims}
        onTrimChange={setActiveTrims}
        showCompareMode={true}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna izquierda - Información */}
        <div className="lg:col-span-2 space-y-8">
          {/* Photo Gallery */}
          <PhotoGallery
            photos={amarokPhotos}
            vehicleName={`${vehicle.brand} ${vehicle.model}`}
            defaultGroupBy="year"
          />

          {/* Gráfico de precios */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="h-6 w-6 mr-2 text-argentina-blue" />
              Evolución de precios por versión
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
                    formatter={(value: number, name: string, props: any) => {
                      const trim = props.payload.trim
                      return [
                        `$${value.toLocaleString('es-AR')}`, 
                        `${trim} - ${name.includes('Con impuestos') ? 'Con impuestos' : 'Precio base'}`
                      ]
                    }}
                    labelFormatter={(label) => `Año: ${label}`}
                  />
                  {activeTrims.map((trim, index) => {
                    const colors = ['#3b82f6', '#10b981', '#ef4444', '#8b5cf6', '#f59e0b']
                    const trimData = priceData.filter(d => d.trim === trim)
                    
                    return (
                      <Line 
                        key={trim}
                        type="monotone" 
                        data={trimData}
                        dataKey="priceARS" 
                        stroke={colors[index % colors.length]}
                        strokeWidth={3}
                        name={trim}
                        dot={{ r: 6 }}
                        activeDot={{ r: 8 }}
                      />
                    )
                  })}
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              <p>
                💡 <strong>Observación:</strong> Comparación de precios entre versiones {activeTrims.join(' vs ')}.
                {vehicle.totalRelaunches && ` Se relanzó ${vehicle.totalRelaunches} veces con cambios mínimos.`}
              </p>
            </div>
          </div>

          {/* Comparación de versiones */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <ArrowRightLeft className="h-6 w-6 mr-2 text-argentina-blue" />
              Comparación de versiones {activeTrims.length > 1 ? `(${activeTrims.join(' vs ')})` : ''}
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
                  {filteredVersions.map((version, index) => {
                    const versionPriceUSD = calculateBluePrice(version.priceARS, blueRate)
                    const versionTrim = version.versionType === 'trendline' ? 'Trendline' : 
                                       version.versionType === 'highline' ? 'Highline' : 
                                       version.versionType === 'extreme' ? 'Extreme' : 
                                       version.versionType || 'Standard'
                    
                    return (
                      <tr 
                        key={`${version.year}-${versionTrim}`} 
                        className={`border-b border-gray-100 hover:bg-gray-50 ${
                          index === filteredVersions.length - 1 ? 'bg-blue-50' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="font-bold text-gray-900">{version.year}</div>
                          {index === 0 && <div className="text-xs text-gray-500">Primera versión</div>}
                          {index === filteredVersions.length - 1 && <div className="text-xs text-blue-600">Actual</div>}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-900">{version.name}</div>
                          <div className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${
                            versionTrim === 'Trendline' ? 'bg-blue-100 text-blue-800' :
                            versionTrim === 'Highline' ? 'bg-green-100 text-green-800' :
                            versionTrim === 'Extreme' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {versionTrim}
                          </div>
                          {version.engine && (
                            <div className="text-sm text-gray-600 mt-1">{version.engine}</div>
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
          {/* Price Calculator */}
          <PriceCalculator
            basePriceARS={latestVersion.priceARS}
            initialBlueRate={blueRate}
          />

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
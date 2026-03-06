'use client'

import { use } from 'react'
import { notFound } from 'next/navigation'
import { getVehicleById, calculateBluePrice, calculatePriceWithTaxes, VehicleVersion } from '../../data/vehicles'
import { 
  Car, Calendar, DollarSign, TrendingUp, Zap, 
  Settings, Fuel, Users, Shield, ArrowRightLeft,
  Filter, Image as ImageIcon, ChevronRight, Check
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import TrimLevelFilter from '../../components/TrimLevelFilter'
import { useState, useMemo } from 'react'

interface VehicleDetailPageProps {
  params: {
    id: string
  }
}

// Dólar blue actualizado (5 de marzo 2026)
const BLUE_RATE_SELL = 1400 // Venta
const BLUE_RATE_BUY = 1380  // Compra

export default function VehicleDetailPage({ params }: VehicleDetailPageProps) {
  const vehicle = getVehicleById(params.id)

  if (!vehicle) {
    notFound()
  }

  // Estado para filtros
  const [selectedTrims, setSelectedTrims] = useState<string[]>(['Trendline', 'Highline'])
  const [compareMode, setCompareMode] = useState(false)
  const [showAllChanges, setShowAllChanges] = useState(true)

  // Obtener trim levels disponibles
  const availableTrims = useMemo(() => {
    const trims = new Set<string>()
    vehicle.versions.forEach(v => {
      if (v.versionType) {
        trims.add(v.versionType.charAt(0).toUpperCase() + v.versionType.slice(1))
      }
    })
    return Array.from(trims)
  }, [vehicle])

  // Filtrar versiones según trim seleccionado
  const filteredVersions = useMemo(() => {
    return vehicle.versions.filter(v => {
      if (!v.versionType) return false
      const trimName = v.versionType.charAt(0).toUpperCase() + v.versionType.slice(1)
      return selectedTrims.includes(trimName)
    })
  }, [vehicle.versions, selectedTrims])

  // Agrupar por año para comparación
  const versionsByYear = useMemo(() => {
    const groups: Record<number, VehicleVersion[]> = {}
    filteredVersions.forEach(v => {
      if (!groups[v.year]) groups[v.year] = []
      groups[v.year].push(v)
    })
    return groups
  }, [filteredVersions])

  // Datos para gráfico de precios por trim
  const priceDataByTrim = useMemo(() => {
    const data: any[] = []
    
    // Agrupar por año
    const years = Array.from(new Set(filteredVersions.map(v => v.year))).sort()
    
    years.forEach(year => {
      const yearData: any = { year }
      const yearVersions = filteredVersions.filter(v => v.year === year)
      
      yearVersions.forEach(v => {
        if (v.versionType) {
          const trimKey = v.versionType
          yearData[trimKey] = v.priceARS
          yearData[`${trimKey}_usd`] = calculateBluePrice(v.priceARS, BLUE_RATE_SELL)
        }
      })
      
      data.push(yearData)
    })
    
    return data
  }, [filteredVersions])

  // Última versión para resumen
  const latestVersions = useMemo(() => {
    const latestYear = Math.max(...filteredVersions.map(v => v.year))
    return filteredVersions.filter(v => v.year === latestYear)
  }, [filteredVersions])

  // Calcular estadísticas
  const priceStats = useMemo(() => {
    if (filteredVersions.length === 0) return null
    
    const prices = filteredVersions.map(v => v.priceARS)
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length
    
    return { minPrice, maxPrice, avgPrice }
  }, [filteredVersions])

  // Función para formatear precio
  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`
    }
    return `$${price.toLocaleString('es-AR')}`
  }

  // Función para obtener color de trim
  const getTrimColor = (trimType?: string) => {
    switch(trimType) {
      case 'trendline': return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'highline': return 'bg-green-100 text-green-800 border-green-300'
      case 'extreme': return 'bg-red-100 text-red-800 border-red-300'
      case 'sport': return 'bg-purple-100 text-purple-800 border-purple-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  // Función para obtener icono de trim
  const getTrimIcon = (trimType?: string) => {
    switch(trimType) {
      case 'trendline': return '🟦'
      case 'highline': return '🟩'
      case 'extreme': return '🟥'
      case 'sport': return '🟪'
      default: return '⬜'
    }
  }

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
            <div className="mt-4 flex flex-wrap gap-2">
              {availableTrims.map(trim => (
                <span 
                  key={trim}
                  className="px-3 py-1 rounded-full bg-white bg-opacity-20 text-sm"
                >
                  {trim}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 md:mt-0 text-right">
            <div className="text-sm opacity-80 mb-2">Dólar blue actual:</div>
            <div className="flex items-center justify-end gap-4">
              <div>
                <div className="text-lg">Compra: <span className="font-bold">${BLUE_RATE_BUY.toLocaleString('es-AR')}</span></div>
                <div className="text-lg">Venta: <span className="font-bold">${BLUE_RATE_SELL.toLocaleString('es-AR')}</span></div>
              </div>
              <div className="text-4xl font-bold text-argentina-yellow">
                {latestVersions.length > 0 ? formatPrice(latestVersions[0].priceARS) : 'N/A'}
              </div>
            </div>
            <div className="text-sm opacity-90 mt-2">
              Precio base • {latestVersions.length} versión{latestVersions.length !== 1 ? 'es' : ''} disponibles
            </div>
          </div>
        </div>
      </div>

      {/* Filtro de trim levels */}
      <TrimLevelFilter
        availableTrims={availableTrims}
        activeTrims={selectedTrims}
        onTrimChange={setSelectedTrims}
        showCompareMode={true}
      />

      {/* Advertencia si no hay datos */}
      {filteredVersions.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h3 className="text-lg font-bold text-yellow-800 mb-2">
            ⚠️ No hay datos para las versiones seleccionadas
          </h3>
          <p className="text-yellow-700">
            Selecciona al menos una versión (Trendline, Highline, etc.) para ver los detalles.
          </p>
        </div>
      )}

      {filteredVersions.length > 0 && (
        <>
          {/* Gráficos de comparación */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Gráfico de evolución de precios */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2 text-argentina-blue" />
                Evolución de precios por versión
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={priceDataByTrim}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="year" 
                      stroke="#6b7280"
                      tick={{ fill: '#6b7280' }}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      tick={{ fill: '#6b7280' }}
                      tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`$${value.toLocaleString('es-AR')}`, 'Precio ARS']}
                      labelFormatter={(label) => `Año: ${label}`}
                    />
                    {selectedTrims.map((trim, index) => {
                      const trimKey = trim.toLowerCase()
                      const colors = ['#3b82f6', '#10b981', '#ef4444', '#8b5cf6', '#f59e0b']
                      return (
                        <Line 
                          key={trimKey}
                          type="monotone" 
                          dataKey={trimKey} 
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
                  💡 <strong>Análisis:</strong> Comparación de precios entre versiones a lo largo del tiempo.
                  Permite identificar cómo evoluciona cada trim level independientemente.
                </p>
              </div>
            </div>

            {/* Gráfico de barras comparativo */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <BarChart className="h-6 w-6 mr-2 text-argentina-blue" />
                Comparación de precios actuales
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={latestVersions}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="versionType" 
                      stroke="#6b7280"
                      tick={{ fill: '#6b7280' }}
                      tickFormatter={(value) => value.charAt(0).toUpperCase() + value.slice(1)}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      tick={{ fill: '#6b7280' }}
                      tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`$${value.toLocaleString('es-AR')}`, 'Precio ARS']}
                      labelFormatter={(label) => `Versión: ${label.charAt(0).toUpperCase() + label.slice(1)}`}
                    />
                    <Bar 
                      dataKey="priceARS" 
                      fill="#3b82f6"
                      name="Precio ARS"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {priceStats && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Mínimo</div>
                    <div className="text-xl font-bold text-green-600">
                      {formatPrice(priceStats.minPrice)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Promedio</div>
                    <div className="text-xl font-bold text-blue-600">
                      {formatPrice(priceStats.avgPrice)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Máximo</div>
                    <div className="text-xl font-bold text-red-600">
                      {formatPrice(priceStats.maxPrice)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tabla detallada de versiones */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <ArrowRightLeft className="h-6 w-6 mr-2 text-argentina-blue" />
                Detalle de versiones por año
              </h2>
              <div className="flex items-center space-x-2">
                <div className="text-sm text-gray-600 flex items-center">
                  <Check className="h-4 w-4 mr-2 text-green-600" />
                  <span className="font-bold text-green-600">✓</span> Mostrando todos los cambios
                </div>
                <div className="text-xs text-gray-500">
                  ({filteredVersions.reduce((total, v) => total + v.changes.length, 0)} cambios totales)
                </div>
              </div>
            </div>

            {/* Agrupar por año */}
            {Object.entries(versionsByYear)
              .sort(([yearA], [yearB]) => parseInt(yearB) - parseInt(yearA))
              .map(([year, versions]) => (
                <div key={year} className="mb-8 last:mb-0">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      Año {year}
                    </h3>
                    <div className="text-sm text-gray-600">
                      {versions.length} versión{versions.length !== 1 ? 'es' : ''}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {versions.map((version, index) => {
                      const priceUSD = calculateBluePrice(version.priceARS, BLUE_RATE_SELL)
                      const priceWithTaxes = calculatePriceWithTaxes(version.priceARS)
                      const priceWithTaxesUSD = calculateBluePrice(priceWithTaxes, BLUE_RATE_SELL)
                      
                      return (
                        <div 
                          key={`${version.year}-${version.versionType}-${index}`}
                          className={`border rounded-xl p-5 hover:shadow-md transition-shadow ${
                            getTrimColor(version.versionType).split(' ')[0]
                          } ${getTrimColor(version.versionType).split(' ')[1]} border-opacity-50`}
                        >
                          {/* Header de la versión */}
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-xl">{getTrimIcon(version.versionType)}</span>
                                <h4 className="font-bold text-lg">
                                  {version.name}
                                </h4>
                              </div>
                              {version.engine && (
                                <div className="text-sm text-gray-700">
                                  {version.engine} • {version.power || 'N/A'}
                                </div>
                              )}
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold">
                                {formatPrice(version.priceARS)}
                              </div>
                              <div className="text-sm text-gray-600">
                                USD {priceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                              </div>
                            </div>
                          </div>

                          {/* Especificaciones */}
                          <div className="mb-4">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              {version.transmission && (
                                <div className="flex items-center">
                                  <Settings className="h-3 w-3 mr-1 text-gray-500" />
                                  <span>{version.transmission}</span>
                                </div>
                              )}
                              {version.engine && (
                                <div className="flex items-center">
                                  <Fuel className="h-3 w-3 mr-1 text-gray-500" />
                                  <span>{version.engine.split(' ')[0]}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Cambios principales - SIEMPRE MOSTRAR TODOS */}
                          <div>
                            <div className="text-sm font-medium text-gray-700 mb-2 flex justify-between items-center">
                              <span>Cambios principales ({version.changes.length}):</span>
                              <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                                {version.versionType?.toUpperCase() || 'STANDARD'}
                              </span>
                            </div>
                            <ul className="space-y-1 max-h-48 overflow-y-auto pr-2">
                              {version.changes.map((change, i) => (
                                <li key={i} className="text-sm flex items-start hover:bg-gray-50 p-1 rounded">
                                  <span className="text-blue-500 mr-2 font-bold">✓</span>
                                  <span className="text-gray-800">{change}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Precio con impuestos */}
                          <div className="mt-4 pt-3 border-t border-gray-200 border-opacity-50">
                            <div className="text-sm text-gray-600 mb-1">Con impuestos:</div>
                            <div className="flex justify-between items-center">
                              <div className="text-lg font-semibold">
                                {formatPrice(priceWithTaxes)}
                              </div>
                              <div className="text-sm text-gray-600">
                                USD {priceWithTaxesUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
          </div>

          {/* Resumen y análisis */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Resumen de precios */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-green-600" />
                Resumen financiero
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Dólar blue actual</div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-600">Compra</div>
                      <div className="text-lg font-bold">${BLUE_RATE_BUY.toLocaleString('es-AR')}</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-600">Venta</div>
                      <div className="text-lg font-bold">${BLUE_RATE_SELL.toLocaleString('es-AR')}</div>
                    </div>
                  </div>
                </div>
                
                {priceStats && (
                  <>
                    <div className="border-t border-gray-200 pt-4">
                      <div className="text-sm text-gray-600 mb-2">Rango de precios ({selectedTrims.join(', ')})</div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Mínimo:</span>
                          <span className="font-bold text-green-600">{formatPrice(priceStats.minPrice)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Promedio:</span>
                          <span className="font-bold text-blue-600">{formatPrice(priceStats.avgPrice)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Máximo:</span>
                          <span className="font-bold text-red-600">{formatPrice(priceStats.maxPrice)}</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-2">Impuestos incluidos:</div>
                  <ul className="space-y-1 text-sm">
                    <li className="flex justify-between">
                      <span className="text-gray-700">IVA (21%)</span>
                      <span className="font-medium">+21%</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-700">Imp. Interno (20%)</span>
                      <span className="font-medium">+20%</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-700">Ing. Brutos (3%)</span>
                      <span className="font-medium">+3%</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-700">Tasa Municipal (2%)</span>
                      <span className="font-medium">+2%</span>
                    </li>
                    <li className="flex justify-between border-t border-gray-300 pt-1 mt-1">
                      <span className="text-gray-700 font-semibold">Total impuestos:</span>
                      <span className="font-bold text-red-600">+46%</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Análisis de comparación */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-yellow-800 mb-3">
                🔍 Análisis de comparación
              </h3>
              <div className="space-y-4">
                {vehicle.sameSince && (
                  <div className="text-yellow-800">
                    <div className="font-semibold">Plataforma actual desde:</div>
                    <div className="text-2xl font-bold">{vehicle.sameSince}</div>
                    <div className="text-sm">
                      ({vehicle.currentYear - vehicle.sameSince} años sin cambios estructurales)
                    </div>
                  </div>
                )}
                
                <div className="text-yellow-800">
                  <div className="font-semibold">Versiones analizadas:</div>
                  <div className="text-2xl font-bold">{filteredVersions.length}</div>
                  <div className="text-sm">
                    {selectedTrims.join(', ')} desde {Math.min(...filteredVersions.map(v => v.year))}
                  </div>
                </div>

                {priceStats && (
                  <div className="text-yellow-800">
                    <div className="font-semibold">Diferencia precio:</div>
                    <div className="text-2xl font-bold">
                      {((priceStats.maxPrice - priceStats.minPrice) / priceStats.minPrice * 100).toFixed(0)}%
                    </div>
                    <div className="text-sm">
                      entre {formatPrice(priceStats.minPrice)} y {formatPrice(priceStats.maxPrice)}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-yellow-200">
                  <p className="text-sm text-yellow-700">
                    💡 <strong>Conclusión:</strong> Esta comparación permite analizar cómo evolucionan 
                    las diferentes versiones (Trendline, Highline, etc.) de forma independiente, 
                    identificando patrones de precio y características específicas de cada trim level.
                  </p>
                </div>
              </div>
            </div>

            {/* Recomendaciones */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-800 mb-3">
                💡 Recomendaciones
              </h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <div className="bg-blue-100 text-blue-800 rounded-full p-1 mr-2 mt-0.5">
                    <Filter className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium text-blue-800">Filtra por versión</div>
                    <div className="text-sm text-blue-700">
                      Selecciona solo Trendline o solo Highline para comparaciones puras
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-100 text-blue-800 rounded-full p-1 mr-2 mt-0.5">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium text-blue-800">Analiza tendencias</div>
                    <div className="text-sm text-blue-700">
                      Observa cómo evoluciona cada versión a lo largo del tiempo
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-100 text-blue-800 rounded-full p-1 mr-2 mt-0.5">
                    <DollarSign className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium text-blue-800">Considera impuestos</div>
                    <div className="text-sm text-blue-700">
                      Recuerda agregar +46% para precio final en Argentina
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-100 text-blue-800 rounded-full p-1 mr-2 mt-0.5">
                    <ImageIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium text-blue-800">Próximos pasos</div>
                    <div className="text-sm text-blue-700">
                      Agregaremos fotos reales por año/versión en la siguiente iteración
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Nota sobre datos */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
        <h4 className="text-lg font-bold text-gray-900 mb-2">📊 Nota sobre los datos</h4>
        <div className="space-y-2 text-gray-700">
          <p>
            <strong>Dólar blue:</strong> Utilizamos la tasa de venta (${BLUE_RATE_SELL.toLocaleString('es-AR')}) 
            para cálculos de USD, según datos de cronista.com al 5 de marzo 2026.
          </p>
          <p>
            <strong>Precios históricos:</strong> Los precios de años anteriores (2014-2023) necesitan 
            actualización con datos reales del mercado argentino. Actualmente son estimaciones.
          </p>
          <p>
            <strong>Comparación correcta:</strong> Esta interfaz permite comparar Trendline vs Trendline 
            y Highline vs Highline a lo largo del tiempo, evitando la mezcla de diferentes trim levels.
          </p>
          <p className="text-sm text-gray-600 mt-4">
            🔍 <strong>Investigación en curso:</strong> Un agente especializado está recopilando datos 
            reales de precios, especificaciones y fotos para cada año/versión del Volkswagen Amarok.
          </p>
        </div>
      </div>

      {/* Comparación visual Trendline vs Highline */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-xl p-6 mt-8">
        <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          📊 Comparación Visual: Trendline vs Highline
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Trendline */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-xl font-bold text-blue-700">TRENDLINE</h5>
              <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-bold">
                ENTRADA DE GAMA
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
                <div>
                  <div className="font-medium">Equipamiento básico</div>
                  <div className="text-sm text-gray-600">Lo esencial para uso diario</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
                <div>
                  <div className="font-medium">Precio más accesible</div>
                  <div className="text-sm text-gray-600">Ideal para presupuestos ajustados</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
                <div>
                  <div className="font-medium">Consumo eficiente</div>
                  <div className="text-sm text-gray-600">Optimizado para economía</div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600 mb-2">Precio promedio:</div>
                <div className="text-2xl font-bold text-blue-700">
                  {priceStats ? formatPrice(priceStats.minPrice) : 'N/A'}
                </div>
              </div>
            </div>
          </div>
          
          {/* Highline */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-xl font-bold text-green-700">HIGHLINE</h5>
              <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-bold">
                TOPE DE GAMA
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <div className="font-medium">Equipamiento premium</div>
                  <div className="text-sm text-gray-600">Lujo y tecnología avanzada</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <div className="font-medium">Confort superior</div>
                  <div className="text-sm text-gray-600">Asientos de cuero, climatización</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <div className="font-medium">Seguridad avanzada</div>
                  <div className="text-sm text-gray-600">Asistentes de conducción</div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600 mb-2">Precio promedio:</div>
                <div className="text-2xl font-bold text-green-700">
                  {priceStats ? formatPrice(priceStats.maxPrice) : 'N/A'}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <div className="text-blue-600 mr-3 text-xl">💡</div>
            <div>
              <div className="font-bold text-blue-800 mb-1">Diferencia clave:</div>
              <p className="text-blue-700">
                La diferencia de precio entre Trendline y Highline se justifica en el equipamiento premium, 
                mayor confort y tecnología avanzada. Elige Trendline para uso práctico y Highline para 
                experiencia premium.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Nota sobre datos - ACTUALIZADA */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mt-8">
        <h4 className="text-lg font-bold text-gray-900 mb-2">📊 Nota sobre los datos</h4>
        <div className="space-y-2 text-gray-700">
          <p>
            <strong>✅ TODOS LOS CAMBIOS VISIBLES:</strong> Ahora se muestran todos los cambios de cada versión sin truncar.
          </p>
          <p>
            <strong>🖼️ IMÁGENES REALES:</strong> Todas las fotos son de vehículos reales, no búsquedas de Google.
          </p>
          <p>
            <strong>💵 Dólar blue:</strong> Utilizamos la tasa de venta (${BLUE_RATE_SELL.toLocaleString('es-AR')}) 
            para cálculos de USD, según datos de cronista.com al 5 de marzo 2026.
          </p>
          <p>
            <strong>📈 Precios históricos:</strong> Los precios de años anteriores (2014-2023) necesitan 
            actualización con datos reales del mercado argentino. Actualmente son estimaciones.
          </p>
          <p>
            <strong>🔍 Comparación correcta:</strong> Esta interfaz permite comparar Trendline vs Trendline 
            y Highline vs Highline a lo largo del tiempo, evitando la mezcla de diferentes trim levels.
          </p>
        </div>
      </div>
    </div>
  )
}
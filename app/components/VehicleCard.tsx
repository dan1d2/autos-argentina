'use client'

import { Vehicle, calculateBluePrice, calculatePriceWithTaxes } from '../data/vehicles'
import { Car, Calendar, DollarSign, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'

interface VehicleCardProps {
  vehicle: Vehicle
  blueRate: number
}

export default function VehicleCard({ vehicle, blueRate }: VehicleCardProps) {
  const latestVersion = vehicle.versions[vehicle.versions.length - 1]
  const basePriceUSD = calculateBluePrice(latestVersion.priceARS, blueRate)
  const priceWithTaxes = calculatePriceWithTaxes(latestVersion.priceARS)
  const priceWithTaxesUSD = calculateBluePrice(priceWithTaxes, blueRate)
  
  const yearsSame = vehicle.sameSince ? vehicle.currentYear - vehicle.sameSince : 0

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
      {/* Header con imagen y badge */}
      <div className="relative h-48 bg-gradient-to-r from-gray-100 to-gray-200">
        <div className="absolute inset-0 flex items-center justify-center">
          <Car className="h-32 w-32 text-gray-300 opacity-50" />
        </div>
        <div className="absolute top-4 left-4">
          <div className="bg-argentina-blue text-white px-3 py-1 rounded-full text-sm font-semibold">
            {vehicle.brand}
          </div>
        </div>
        <div className="absolute top-4 right-4">
          {yearsSame > 0 && (
            <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
              {yearsSame} años igual
            </div>
          )}
        </div>
      </div>

      {/* Contenido */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              {vehicle.category === 'pickup' ? 'Pickup' : 
               vehicle.category === 'suv' ? 'SUV' : 
               vehicle.category === 'sedan' ? 'Sedán' : 
               'Hatchback'} • {vehicle.firstYear}-{vehicle.currentYear}
            </p>
          </div>
          {vehicle.totalRelaunches && (
            <div className="text-right">
              <div className="text-sm text-gray-500">Relanzamientos</div>
              <div className="text-2xl font-bold text-argentina-blue">
                {vehicle.totalRelaunches}
              </div>
            </div>
          )}
        </div>

        <p className="text-gray-700 mb-6">
          {vehicle.description}
        </p>

        {/* Precios */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-gray-600" />
              <span className="font-semibold text-gray-900">Precio base</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900">
                ${latestVersion.priceARS.toLocaleString('es-AR')}
              </div>
              <div className="text-sm text-gray-600">
                USD {basePriceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-yellow-600" />
              <span className="font-semibold text-gray-900">Con impuestos</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-red-600">
                ${priceWithTaxes.toLocaleString('es-AR')}
              </div>
              <div className="text-sm text-gray-600">
                USD {priceWithTaxesUSD.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </div>
            </div>
          </div>
        </div>

        {/* Versiones */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-gray-600" />
              <span className="font-semibold text-gray-900">Versiones principales</span>
            </div>
            <span className="text-sm text-gray-600">
              {vehicle.versions.length} versiones
            </span>
          </div>
          <div className="space-y-2">
            {vehicle.versions.slice(-3).map((version, index) => (
              <div key={version.year} className="flex justify-between items-center text-sm">
                <div className="flex items-center space-x-2">
                  <div className={`h-2 w-2 rounded-full ${
                    index === 0 ? 'bg-green-500' : 
                    index === 1 ? 'bg-blue-500' : 'bg-gray-400'
                  }`} />
                  <span className="font-medium">{version.year}</span>
                  <span className="text-gray-600 truncate">{version.name}</span>
                </div>
                <div className="text-gray-900 font-medium">
                  ${version.priceARS.toLocaleString('es-AR')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cambios recientes */}
        {latestVersion.changes && latestVersion.changes.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              <TrendingUp className="h-5 w-5 text-gray-600" />
              <span className="font-semibold text-gray-900">Cambios en {latestVersion.year}</span>
            </div>
            <ul className="space-y-1">
              {latestVersion.changes.slice(0, 3).map((change, index) => (
                <li key={index} className="flex items-start text-sm">
                  <span className="text-argentina-blue mr-2">•</span>
                  <span className="text-gray-700">{change}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Botón de acción */}
        <Link
          href={`/vehiculo/${vehicle.id}`}
          className="block w-full bg-argentina-blue text-white text-center font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Ver análisis completo
        </Link>
      </div>
    </div>
  )
}
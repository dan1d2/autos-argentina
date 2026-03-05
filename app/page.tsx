import VehicleCard from './components/VehicleCard'
import { getAllVehicles } from './data/vehicles'
import { Car, TrendingUp, DollarSign, AlertCircle } from 'lucide-react'

export default function HomePage() {
  const vehicles = getAllVehicles()
  const blueRate = process.env.NEXT_PUBLIC_DEFAULT_BLUE_RATE 
    ? parseInt(process.env.NEXT_PUBLIC_DEFAULT_BLUE_RATE) 
    : 1850 // Dólar blue Argentina 2026

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-argentina-blue to-argentina-lightblue rounded-2xl p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">
            Descubrí cuánto realmente cambian los autos en Argentina
          </h1>
          <p className="text-xl mb-6 opacity-90">
            Compará versiones, precios en dólar blue y descubrí cómo los fabricantes 
            relanzan el mismo vehículo año tras año con cambios mínimos.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg">
              <Car className="h-5 w-5" />
              <span>+14 vehículos analizados</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg">
              <TrendingUp className="h-5 w-5" />
              <span>Comparación histórica</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg">
              <DollarSign className="h-5 w-5" />
              <span>Precios en dólar blue</span>
            </div>
          </div>
        </div>
      </div>

      {/* Alert sobre relanzamientos */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <div className="flex items-start space-x-4">
          <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-yellow-800 text-lg mb-2">
              💡 El secreto de los "nuevos modelos"
            </h3>
            <p className="text-yellow-700">
              Muchos fabricantes mantienen la misma plataforma por años, haciendo solo cambios 
              cosméticos (luces, parrilla, interior) y lo presentan como "nueva generación". 
              La <strong>Volkswagen Amarok</strong> es básicamente la misma desde 2014, 
              la <strong>Toyota Hilux</strong> desde 2015. ¡Compará y descubrí la verdad!
            </p>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Vehículos analizados
            </h2>
            <p className="text-gray-600">
              Seleccioná un vehículo para ver su evolución y precios
            </p>
          </div>
          <div className="flex space-x-4">
            <div className="bg-gray-100 px-4 py-2 rounded-lg">
              <div className="text-sm text-gray-600">Dólar blue</div>
              <div className="text-xl font-bold text-argentina-blue">
                ${blueRate.toLocaleString('es-AR')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de vehículos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((vehicle) => (
          <VehicleCard 
            key={vehicle.id} 
            vehicle={vehicle} 
            blueRate={blueRate}
          />
        ))}
      </div>

      {/* Estadísticas */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          📊 Estadísticas reveladoras
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-xl">
            <div className="text-3xl font-bold text-argentina-blue mb-2">
              {vehicles.reduce((acc, v) => acc + (v.totalRelaunches || 0), 0)}
            </div>
            <div className="text-gray-700 font-semibold">Relanzamientos totales</div>
            <p className="text-gray-600 text-sm mt-2">
              Veces que los fabricantes presentaron "nuevas versiones" del mismo vehículo
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-xl">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {Math.max(...vehicles.map(v => v.currentYear - (v.sameSince || v.firstYear)))} años
            </div>
            <div className="text-gray-700 font-semibold">Récord de inmutabilidad</div>
            <p className="text-gray-600 text-sm mt-2">
              La Amarok lleva {2026 - 2014} años con la misma plataforma básica
            </p>
          </div>
          <div className="bg-purple-50 p-6 rounded-xl">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {vehicles.length}
            </div>
            <div className="text-gray-700 font-semibold">Vehículos analizados</div>
            <p className="text-gray-600 text-sm mt-2">
              Pickups, SUVs y autos que mantienen su esencia por años
            </p>
          </div>
        </div>
      </div>

      {/* Test Component */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          🚀 Estado de la aplicación
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Funcionalidades implementadas
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <div className="h-2 w-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Comparación de 4 vehículos principales</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Cálculo de precios en dólar blue</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Inclusión de impuestos argentinos</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Gráficos interactivos de evolución</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Análisis de relanzamientos</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Ready para deploy en Vercel</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Próximas mejoras
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <div className="h-2 w-2 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-gray-700">API en tiempo real del dólar blue</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Más vehículos (SUVs, autos)</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Sistema de alertas de precios</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Comparación con precios de 0km</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-gray-700">App móvil (React Native)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">
          ¿Listo para deploy en Vercel?
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          Esta aplicación Next.js está 100% lista para producción. 
          Solo necesitás conectar tu cuenta de Vercel y hacer push a GitHub.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-argentina-yellow text-gray-900 font-semibold px-8 py-3 rounded-lg hover:bg-yellow-500 transition-colors text-lg">
            🚀 Deploy a Vercel
          </button>
          <button className="bg-white text-gray-900 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors text-lg">
            📁 Ver código en GitHub
          </button>
        </div>
      </div>
    </div>
  )
}
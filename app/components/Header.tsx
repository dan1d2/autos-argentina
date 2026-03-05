import { Car, DollarSign, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-md border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="bg-argentina-blue p-2 rounded-lg">
              <Car className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Autos Argentina
              </h1>
              <p className="text-sm text-gray-600">
                Comparación de precios en dólar blue
              </p>
            </div>
          </div>
          
          <nav className="flex space-x-6">
            <Link 
              href="/" 
              className="flex items-center space-x-2 text-gray-700 hover:text-argentina-blue transition-colors"
            >
              <Car className="h-5 w-5" />
              <span>Vehículos</span>
            </Link>
            <Link 
              href="/comparar" 
              className="flex items-center space-x-2 text-gray-700 hover:text-argentina-blue transition-colors"
            >
              <TrendingUp className="h-5 w-5" />
              <span>Comparar</span>
            </Link>
            <Link 
              href="/precios" 
              className="flex items-center space-x-2 text-gray-700 hover:text-argentina-blue transition-colors"
            >
              <DollarSign className="h-5 w-5" />
              <span>Precios Blue</span>
            </Link>
          </nav>
        </div>
        
        <div className="mt-4 bg-argentina-lightblue/10 p-4 rounded-lg border border-argentina-lightblue/20">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900">
                💡 ¿Sabías que muchos autos son los mismos por años?
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                La Amarok es básicamente la misma desde 2014. ¡Descubrí qué realmente cambia entre versiones!
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-argentina-blue">
                $1,250
              </div>
              <div className="text-sm text-gray-600">
                Dólar blue hoy
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
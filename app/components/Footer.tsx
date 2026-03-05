import { Github, Twitter, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-argentina-yellow">
              Autos Argentina
            </h3>
            <p className="text-gray-400">
              Plataforma para comparar autos y camionetas argentinas con sus versiones anteriores.
              Precios calculados en dólar blue con impuestos incluidos.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-argentina-lightblue">
              Datos importantes
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>• Precios actualizados diariamente</li>
              <li>• Cálculo automático de impuestos</li>
              <li>• Comparación histórica de modelos</li>
              <li>• Análisis de cambios reales entre versiones</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-argentina-lightblue">
              Contribuir
            </h4>
            <p className="text-gray-400 mb-4">
              ¿Encontraste un error o tenés datos nuevos?
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="Discord"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>
            © {new Date().getFullYear()} Autos Argentina. 
            Los precios son estimativos y pueden variar. 
            Dólar blue obtenido de fuentes públicas.
          </p>
          <p className="mt-2">
            Esta plataforma expone cómo los fabricantes relanzan los mismos vehículos con cambios mínimos.
          </p>
        </div>
      </div>
    </footer>
  )
}
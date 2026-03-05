'use client'

import { useState } from 'react'
import { Filter } from 'lucide-react'

interface TrimLevelFilterProps {
  availableTrims: string[]
  activeTrims: string[]
  onTrimChange: (trims: string[]) => void
  showCompareMode?: boolean
}

export default function TrimLevelFilter({
  availableTrims,
  activeTrims,
  onTrimChange,
  showCompareMode = false
}: TrimLevelFilterProps) {
  const [isComparing, setIsComparing] = useState(false)

  const handleTrimToggle = (trim: string) => {
    if (activeTrims.includes(trim)) {
      // Don't allow deselecting all trims
      if (activeTrims.length > 1) {
        onTrimChange(activeTrims.filter(t => t !== trim))
      }
    } else {
      // In compare mode, limit to 2 selections
      if (showCompareMode && isComparing && activeTrims.length >= 2) {
        // Replace the first selected trim
        onTrimChange([activeTrims[1], trim])
      } else {
        onTrimChange([...activeTrims, trim])
      }
    }
  }

  const getTrimColor = (trim: string) => {
    const colors: Record<string, string> = {
      'Trendline': 'bg-blue-100 text-blue-800 border-blue-300',
      'Highline': 'bg-green-100 text-green-800 border-green-300',
      'Extreme': 'bg-red-100 text-red-800 border-red-300',
      'V6': 'bg-purple-100 text-purple-800 border-purple-300',
      'Final Edition': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'Special Edition': 'bg-pink-100 text-pink-800 border-pink-300'
    }
    return colors[trim] || 'bg-gray-100 text-gray-800 border-gray-300'
  }

  const getTrimIcon = (trim: string) => {
    const icons: Record<string, string> = {
      'Trendline': '🟦',
      'Highline': '🟩',
      'Extreme': '🟥',
      'V6': '🟪',
      'Final Edition': '🟨',
      'Special Edition': '🟧'
    }
    return icons[trim] || '⬜'
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-600" />
          <h3 className="text-lg font-bold text-gray-900">
            Filtrar por versión
          </h3>
          {showCompareMode && (
            <button
              onClick={() => setIsComparing(!isComparing)}
              className={`ml-4 px-3 py-1 text-sm rounded-full ${
                isComparing 
                  ? 'bg-argentina-blue text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {isComparing ? 'Modo comparación activo' : 'Activar modo comparación'}
            </button>
          )}
        </div>

        {isComparing && showCompareMode && (
          <div className="text-sm text-gray-600 bg-blue-50 px-3 py-2 rounded-lg">
            <span className="font-medium">Modo comparación:</span> Selecciona 2 versiones para comparar lado a lado
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap gap-2">
          {availableTrims.map(trim => {
            const isActive = activeTrims.includes(trim)
            const trimColor = getTrimColor(trim)
            
            return (
              <button
                key={trim}
                onClick={() => handleTrimToggle(trim)}
                className={`
                  px-4 py-2 rounded-lg border-2 transition-all duration-200
                  flex items-center space-x-2
                  ${isActive 
                    ? `${trimColor} border-opacity-100 font-semibold scale-105` 
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }
                  ${isComparing && !isActive && activeTrims.length >= 2 
                    ? 'opacity-50 cursor-not-allowed' 
                    : ''
                  }
                `}
                disabled={isComparing && !isActive && activeTrims.length >= 2}
                title={isComparing && !isActive && activeTrims.length >= 2 
                  ? 'Máximo 2 versiones en modo comparación' 
                  : undefined
                }
              >
                <span className="text-lg">{getTrimIcon(trim)}</span>
                <span>{trim}</span>
                {isActive && (
                  <span className="ml-1 text-xs bg-white bg-opacity-30 px-1.5 py-0.5 rounded">
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {activeTrims.length === 0 && (
          <div className="mt-3 text-amber-600 text-sm bg-amber-50 p-3 rounded-lg">
            ⚠️ Selecciona al menos una versión para ver los detalles
          </div>
        )}

        {isComparing && activeTrims.length === 2 && (
          <div className="mt-3 text-green-600 text-sm bg-green-50 p-3 rounded-lg">
            ✅ Comparando {activeTrims[0]} vs {activeTrims[1]}
          </div>
        )}
      </div>

      {/* Legend for trim levels */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Leyenda de versiones:</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
          {availableTrims.map(trim => {
            const trimColor = getTrimColor(trim)
            const icon = getTrimIcon(trim)
            
            return (
              <div key={trim} className="flex items-center space-x-2">
                <span className="text-lg">{icon}</span>
                <span className={`px-2 py-1 rounded ${trimColor.split(' ')[0]} ${trimColor.split(' ')[1]}`}>
                  {trim}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
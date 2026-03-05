'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, Maximize2, Calendar, Filter } from 'lucide-react'

interface VehiclePhoto {
  id: string
  url: string
  alt: string
  year: number
  trim: string
  angle: 'front' | 'side' | 'rear' | 'interior' | 'detail'
  isFeatured?: boolean
}

interface PhotoGalleryProps {
  photos: VehiclePhoto[]
  vehicleName: string
  defaultGroupBy?: 'year' | 'trim' | 'angle'
}

export default function PhotoGallery({
  photos,
  vehicleName,
  defaultGroupBy = 'year'
}: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<VehiclePhoto | null>(null)
  const [groupBy, setGroupBy] = useState<'year' | 'trim' | 'angle'>(defaultGroupBy)
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  // Group photos based on current grouping
  const groupedPhotos = photos.reduce((acc, photo) => {
    const key = photo[groupBy]
    if (!acc[key]) {
      acc[key] = []
    }
    acc[key].push(photo)
    return acc
  }, {} as Record<string, VehiclePhoto[]>)

  // Get available filters for current grouping
  const availableFilters = Object.keys(groupedPhotos)

  // Filter photos if a specific filter is active
  const displayPhotos = activeFilter 
    ? groupedPhotos[activeFilter] || []
    : photos

  // Navigation in lightbox
  const navigatePhoto = useCallback((direction: 'prev' | 'next') => {
    if (!selectedPhoto) return
    
    const currentIndex = displayPhotos.findIndex(p => p.id === selectedPhoto.id)
    let newIndex
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : displayPhotos.length - 1
    } else {
      newIndex = currentIndex < displayPhotos.length - 1 ? currentIndex + 1 : 0
    }
    
    setSelectedPhoto(displayPhotos[newIndex])
  }, [selectedPhoto, displayPhotos])

  // Handle keyboard navigation in lightbox
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!selectedPhoto) return
    
    if (e.key === 'Escape') {
      setSelectedPhoto(null)
    } else if (e.key === 'ArrowLeft') {
      navigatePhoto('prev')
    } else if (e.key === 'ArrowRight') {
      navigatePhoto('next')
    }
  }, [selectedPhoto, navigatePhoto])

  // Add/remove event listener for keyboard navigation
  useState(() => {
    if (selectedPhoto) {
      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }
  })

  const getGroupLabel = (key: string) => {
    switch (groupBy) {
      case 'year':
        return `Año ${key}`
      case 'trim':
        return `Versión ${key}`
      case 'angle':
        const angleLabels: Record<string, string> = {
          'front': 'Vista frontal',
          'side': 'Vista lateral',
          'rear': 'Vista trasera',
          'interior': 'Interior',
          'detail': 'Detalles'
        }
        return angleLabels[key] || key
      default:
        return key
    }
  }

  const getAngleIcon = (angle: string) => {
    const icons: Record<string, string> = {
      'front': '🚗',
      'side': '↔️',
      'rear': '🔙',
      'interior': '🪑',
      'detail': '🔍'
    }
    return icons[angle] || '📷'
  }

  return (
    <div className="space-y-6">
      {/* Gallery Controls */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Galería de fotos - {vehicleName}
            </h3>
            <p className="text-gray-600">
              {photos.length} fotos disponibles • {availableFilters.length} {groupBy === 'year' ? 'años' : groupBy === 'trim' ? 'versiones' : 'ángulos'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {/* Group by selector */}
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={groupBy}
                onChange={(e) => {
                  setGroupBy(e.target.value as 'year' | 'trim' | 'angle')
                  setActiveFilter(null)
                }}
                className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm"
              >
                <option value="year">Agrupar por año</option>
                <option value="trim">Agrupar por versión</option>
                <option value="angle">Agrupar por ángulo</option>
              </select>
            </div>

            {/* Quick filter buttons */}
            <div className="flex flex-wrap gap-2">
              {availableFilters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeFilter === filter
                      ? 'bg-argentina-blue text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {getGroupLabel(filter)}
                  {groupBy === 'angle' && ` ${getAngleIcon(filter)}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active filter indicator */}
        {activeFilter && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-blue-700 font-medium">
                Mostrando: {getGroupLabel(activeFilter)}
              </span>
              <span className="text-blue-600 text-sm">
                ({groupedPhotos[activeFilter]?.length || 0} fotos)
              </span>
            </div>
            <button
              onClick={() => setActiveFilter(null)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Mostrar todas
            </button>
          </div>
        )}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {displayPhotos.map(photo => (
          <div
            key={photo.id}
            className="group relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
            onClick={() => setSelectedPhoto(photo)}
          >
            {/* Photo container */}
            <div className="aspect-square relative bg-gray-100">
              {/* Placeholder image - in production, replace with Next.js Image */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">
                    {getAngleIcon(photo.angle)}
                  </div>
                  <div className="text-gray-700 font-medium">
                    {vehicleName}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">
                    {photo.year} • {photo.trim}
                  </div>
                </div>
              </div>
              
              {/* Photo info overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="font-medium">{photo.alt}</div>
                  <div className="text-sm opacity-90 mt-1">
                    {photo.year} • {photo.trim}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-3 w-3" />
                      <span className="text-xs">Año {photo.year}</span>
                    </div>
                    <Maximize2 className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Featured badge */}
              {photo.isFeatured && (
                <div className="absolute top-2 left-2 bg-argentina-yellow text-gray-900 text-xs font-bold px-2 py-1 rounded">
                  Destacada
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Group headers if not filtered */}
      {!activeFilter && Object.entries(groupedPhotos).map(([group, groupPhotos]) => (
        <div key={group} className="mt-8 first:mt-0">
          <h4 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
            {getGroupLabel(group)} <span className="text-gray-500 text-sm font-normal">({groupPhotos.length} fotos)</span>
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {groupPhotos.map(photo => (
              <div
                key={photo.id}
                className="group relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="aspect-square relative bg-gray-100">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">
                        {getAngleIcon(photo.angle)}
                      </div>
                      <div className="text-gray-700 font-medium">
                        {photo.trim}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                      <div className="text-sm font-medium">{photo.alt}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            onClick={() => navigatePhoto('prev')}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronLeft className="h-12 w-12" />
          </button>

          <button
            onClick={() => navigatePhoto('next')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronRight className="h-12 w-12" />
          </button>

          <div className="relative max-w-4xl max-h-[80vh] w-full">
            {/* Lightbox content */}
            <div className="bg-white rounded-lg overflow-hidden">
              <div className="aspect-video relative bg-gray-900 flex items-center justify-center">
                {/* Photo display area */}
                <div className="text-center text-white p-8">
                  <div className="text-6xl mb-4">
                    {getAngleIcon(selectedPhoto.angle)}
                  </div>
                  <div className="text-2xl font-bold mb-2">
                    {selectedPhoto.alt}
                  </div>
                  <div className="text-lg opacity-90">
                    {vehicleName} • {selectedPhoto.year} • {selectedPhoto.trim}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Año</div>
                    <div className="font-bold text-lg">{selectedPhoto.year}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Versión</div>
                    <div className="font-bold text-lg">{selectedPhoto.trim}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Ángulo</div>
                    <div className="font-bold text-lg">
                      {getGroupLabel(selectedPhoto.angle)}
                    </div>
                  </div>
                </div>
                
                <div className="text-center text-gray-600 text-sm">
                  Foto {displayPhotos.findIndex(p => p.id === selectedPhoto.id) + 1} de {displayPhotos.length}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-0 right-0 text-center text-white text-sm">
            Usa las flechas del teclado para navegar • ESC para salir
          </div>
        </div>
      )}

      {/* Empty state */}
      {displayPhotos.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-md">
          <div className="text-4xl mb-4">📷</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            No hay fotos disponibles
          </h3>
          <p className="text-gray-600 max-w-md mx-auto">
            {activeFilter 
              ? `No hay fotos para ${getGroupLabel(activeFilter).toLowerCase()}. Prueba con otro filtro.`
              : 'Próximamente se agregarán fotos reales del vehículo.'
            }
          </p>
        </div>
      )}
    </div>
  )
}
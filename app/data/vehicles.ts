export type VehicleVersion = {
  year: number
  name: string
  priceARS: number
  changes: string[]
  imageUrl?: string
  engine?: string
  power?: string
  transmission?: string
  versionType?: 'trendline' | 'highline' | 'extreme' | 'sport' | 'custom' | 'standard'
}

export type Vehicle = {
  id: string
  brand: string
  model: string
  category: 'pickup' | 'suv' | 'sedan' | 'hatchback'
  firstYear: number
  currentYear: number
  description: string
  versions: VehicleVersion[]
  sameSince?: number // Año desde el que es básicamente el mismo
  totalRelaunches?: number // Cuántas veces lo relanzaron
}

export const vehicles: Vehicle[] = [
  {
    id: 'volkswagen-amarok',
    brand: 'Volkswagen',
    model: 'Amarok',
    category: 'pickup',
    firstYear: 2010,
    currentYear: 2026,
    description: 'Pickup mediana que mantiene la misma plataforma desde 2014 con cambios cosméticos mínimos.',
    sameSince: 2014,
    totalRelaunches: 5,
    versions: [
      {
        year: 2014,
        name: 'Amarok Trendline',
        priceARS: 450000,
        changes: ['Nuevo diseño frontal', 'Interior renovado', 'Motor 2.0 TDI'],
        engine: '2.0 TDI',
        power: '180 HP',
        transmission: 'Manual 6 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2014,
        name: 'Amarok Highline',
        priceARS: 550000,
        changes: ['Luces LED diurnas', 'Sistema de infoentretenimiento', 'Asientos de cuero'],
        engine: '2.0 TDI',
        power: '180 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      {
        year: 2016,
        name: 'Amarok Trendline',
        priceARS: 650000,
        changes: ['Actualización tecnológica', 'Mejor equipamiento de seguridad', 'Nuevos colores'],
        engine: '2.0 TDI',
        power: '180 HP',
        transmission: 'Manual 6 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2016,
        name: 'Amarok Highline',
        priceARS: 750000,
        changes: ['Sistema multimedia avanzado', 'Asientos calefaccionados', 'Cámara de retroceso'],
        engine: '2.0 TDI',
        power: '180 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      {
        year: 2018,
        name: 'Amarok V6 Trendline',
        priceARS: 850000,
        changes: ['Motor V6 3.0', 'Asistente de remolque', 'Control de crucero adaptativo'],
        engine: '3.0 V6 TDI',
        power: '258 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2018,
        name: 'Amarok V6 Highline',
        priceARS: 950000,
        changes: ['Paquete premium', 'Sistema de sonido premium', 'Asientos de cuero ventilados'],
        engine: '3.0 V6 TDI',
        power: '258 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      {
        year: 2020,
        name: 'Amarok Extreme',
        priceARS: 1100000,
        changes: ['Suspensión elevada', 'Neumáticos todo terreno', 'Barra antivuelco'],
        engine: '3.0 V6 TDI',
        power: '258 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'extreme'
      },
      {
        year: 2023,
        name: 'Amarok Final Edition Trendline',
        priceARS: 1500000,
        changes: ['Acabados especiales', 'Badge "Final Edition"', 'Tapizados exclusivos'],
        engine: '3.0 V6 TDI',
        power: '258 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2023,
        name: 'Amarok Final Edition Highline',
        priceARS: 1650000,
        changes: ['Paquete premium Final Edition', 'Sistema de sonido Harman Kardon', 'Asientos masajeadores'],
        engine: '3.0 V6 TDI',
        power: '258 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      {
        year: 2025,
        name: 'Amarok Trendline 2025',
        priceARS: 55000000,
        changes: ['Nueva generación', 'Diseño modernizado', 'Tecnología actualizada'],
        engine: '2.0 TDI',
        power: '204 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2025,
        name: 'Amarok Highline 2025',
        priceARS: 65000000,
        changes: ['Equipamiento premium', 'Sistema de infoentretenimiento digital', 'Asistente de conducción nivel 2'],
        engine: '2.0 TDI',
        power: '204 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      {
        year: 2026,
        name: 'Amarok Trendline 2026',
        priceARS: 58000000,
        changes: ['Actualización anual', 'Nuevos colores', 'Mejoras en seguridad'],
        engine: '2.0 TDI',
        power: '204 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2026,
        name: 'Amarok Highline 2026',
        priceARS: 68000000,
        changes: ['Actualización premium', 'Nuevas funciones de conectividad', 'Sistema de sonido mejorado'],
        engine: '2.0 TDI',
        power: '204 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      }
    ]
  },
  {
    id: 'toyota-hilux',
    brand: 'Toyota',
    model: 'Hilux',
    category: 'pickup',
    firstYear: 2005,
    currentYear: 2026,
    description: 'Pickup legendaria con múltiples "actualizaciones" que mantienen la misma esencia.',
    sameSince: 2015,
    totalRelaunches: 4,
    versions: [
      {
        year: 2015,
        name: 'Hilux octava generación',
        priceARS: 500000,
        changes: ['Diseño más angular', 'Interior renovado', 'Motor 2.8 turbodiesel'],
        engine: '2.8 GD-6',
        power: '177 HP',
        transmission: 'Manual 6 velocidades'
      },
      {
        year: 2017,
        name: 'Hilux GR Sport',
        priceARS: 750000,
        changes: ['Suspensión deportiva', 'Detalles GR', 'Asientos deportivos'],
        engine: '2.8 GD-6',
        power: '204 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2020,
        name: 'Hilux 2020',
        priceARS: 950000,
        changes: ['Paragolpes rediseñado', 'Luces full LED', 'Sistema de seguridad Toyota Sense'],
        engine: '2.8 GD-6',
        power: '204 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2023,
        name: 'Hilux 2023',
        priceARS: 1300000,
        changes: ['Nueva parrilla', 'Pantalla multimedia 8"', 'Asistente de estacionamiento'],
        engine: '2.8 GD-6',
        power: '204 HP',
        transmission: 'Automática 6 velocidades'
      }
    ]
  },
  {
    id: 'ford-ranger',
    brand: 'Ford',
    model: 'Ranger',
    category: 'pickup',
    firstYear: 2011,
    currentYear: 2026,
    description: 'Pickup que comparte plataforma con la Volkswagen Amarok desde 2022.',
    sameSince: 2019,
    totalRelaunches: 3,
    versions: [
      {
        year: 2019,
        name: 'Ranger Raptor',
        priceARS: 900000,
        changes: ['Suspensión Fox', 'Motor 2.0 biturbo', 'Modo off-road'],
        engine: '2.0 EcoBlue',
        power: '213 HP',
        transmission: 'Automática 10 velocidades'
      },
      {
        year: 2021,
        name: 'Ranger Wildtrak',
        priceARS: 1100000,
        changes: ['Nuevo diseño frontal', 'Pantalla 12"', 'Asistente de conducción'],
        engine: '2.0 EcoBlue',
        power: '213 HP',
        transmission: 'Automática 10 velocidades'
      },
      {
        year: 2023,
        name: 'Ranger 2023',
        priceARS: 1400000,
        changes: ['Plataforma T6.2', 'Interior rediseñado', 'Sistema SYNC 4'],
        engine: '2.0 EcoBlue',
        power: '213 HP',
        transmission: 'Automática 10 velocidades'
      }
    ]
  },
  {
    id: 'chevrolet-s10',
    brand: 'Chevrolet',
    model: 'S10',
    category: 'pickup',
    firstYear: 2012,
    currentYear: 2026,
    description: 'Pickup que mantiene su diseño básico con actualizaciones tecnológicas.',
    sameSince: 2017,
    totalRelaunches: 3,
    versions: [
      {
        year: 2017,
        name: 'S10 nueva generación',
        priceARS: 600000,
        changes: ['Diseño global', 'Motor Duramax 2.8', 'Transmisión 6 velocidades'],
        engine: '2.8 Duramax',
        power: '200 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2020,
        name: 'S10 High Country',
        priceARS: 850000,
        changes: ['Acabados premium', 'Sistema MyLink', 'Asientos ventilados'],
        engine: '2.8 Duramax',
        power: '200 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2023,
        name: 'S10 2023',
        priceARS: 1200000,
        changes: ['Asistente de remolque', 'Cámara 360°', 'Control crucero adaptativo'],
        engine: '2.8 Duramax',
        power: '200 HP',
        transmission: 'Automática 6 velocidades'
      }
    ]
  },
  // ===== PHASE 1 EXPANSION: TOP 5 MOST POPULAR MODELS =====
  {
    id: 'fiat-toro',
    brand: 'Fiat',
    model: 'Toro',
    category: 'pickup',
    firstYear: 2016,
    currentYear: 2026,
    description: 'Pickup mediana que combina diseño SUV con capacidad de carga, muy popular en Argentina.',
    sameSince: 2020,
    totalRelaunches: 2,
    versions: [
      {
        year: 2016,
        name: 'Toro Launch Edition',
        priceARS: 550000,
        changes: ['Lanzamiento en Argentina', 'Motor 2.0 Turbo', 'Diseño innovador'],
        engine: '2.0 Turbo Flex',
        power: '170 HP',
        transmission: 'Automática 9 velocidades'
      },
      {
        year: 2018,
        name: 'Toro Freedom',
        priceARS: 700000,
        changes: ['Versión 4x4', 'Suspensión elevada', 'Control de descenso'],
        engine: '2.0 Turbo Diesel',
        power: '170 HP',
        transmission: 'Automática 9 velocidades'
      },
      {
        year: 2020,
        name: 'Toro 2020',
        priceARS: 850000,
        changes: ['Rediseño frontal', 'Nuevo interior', 'Sistema Uconnect'],
        engine: '2.0 Turbo Diesel',
        power: '170 HP',
        transmission: 'Automática 9 velocidades'
      },
      {
        year: 2023,
        name: 'Toro Ultra',
        priceARS: 1100000,
        changes: ['Asientos premium', 'Pantalla 10.1"', 'Asistente de conducción'],
        engine: '2.0 Turbo Diesel',
        power: '170 HP',
        transmission: 'Automática 9 velocidades'
      }
    ]
  },
  {
    id: 'toyota-corolla-cross',
    brand: 'Toyota',
    model: 'Corolla Cross',
    category: 'suv',
    firstYear: 2020,
    currentYear: 2026,
    description: 'SUV compacto basado en el Corolla, best-seller en Argentina desde su lanzamiento.',
    sameSince: 2020,
    totalRelaunches: 1,
    versions: [
      {
        year: 2020,
        name: 'Corolla Cross Launch',
        priceARS: 800000,
        changes: ['Lanzamiento en Argentina', 'Plataforma TNGA', 'Híbrido opcional'],
        engine: '2.0 Dynamic Force',
        power: '169 HP',
        transmission: 'CVT'
      },
      {
        year: 2022,
        name: 'Corolla Cross GR Sport',
        priceARS: 950000,
        changes: ['Kit deportivo GR', 'Suspensión ajustada', 'Interior exclusivo'],
        engine: '2.0 Dynamic Force',
        power: '169 HP',
        transmission: 'CVT'
      },
      {
        year: 2024,
        name: 'Corolla Cross 2024',
        priceARS: 1200000,
        changes: ['Sistema de seguridad TSS 3.0', 'Pantalla 12.3"', 'Asistente de estacionamiento'],
        engine: '2.0 Dynamic Force',
        power: '169 HP',
        transmission: 'CVT'
      }
    ]
  },
  {
    id: 'chevrolet-onix',
    brand: 'Chevrolet',
    model: 'Onix',
    category: 'sedan',
    firstYear: 2012,
    currentYear: 2026,
    description: 'Best-selling car in Argentina for multiple years, affordable and reliable.',
    sameSince: 2019,
    totalRelaunches: 2,
    versions: [
      {
        year: 2012,
        name: 'Onix primera generación',
        priceARS: 180000,
        changes: ['Lanzamiento en Argentina', 'Motor 1.4', 'Diseño compacto'],
        engine: '1.4 Flex',
        power: '98 HP',
        transmission: 'Manual 5 velocidades'
      },
      {
        year: 2016,
        name: 'Onix Plus',
        priceARS: 300000,
        changes: ['Rediseño completo', 'Motor 1.0 Turbo', 'Mayor espacio'],
        engine: '1.0 Turbo Flex',
        power: '116 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2019,
        name: 'Onix segunda generación',
        priceARS: 450000,
        changes: ['Nueva plataforma', 'Diseño global', 'Sistema MyLink'],
        engine: '1.0 Turbo Flex',
        power: '116 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2022,
        name: 'Onix Premier',
        priceARS: 600000,
        changes: ['Versión premium', 'Asientos de cuero', 'Sistema de seguridad avanzado'],
        engine: '1.0 Turbo Flex',
        power: '116 HP',
        transmission: 'Automática 6 velocidades'
      }
    ]
  },
  {
    id: 'volkswagen-polo',
    brand: 'Volkswagen',
    model: 'Polo',
    category: 'hatchback',
    firstYear: 2010,
    currentYear: 2026,
    description: 'Hatchback premium alemán, referencia en calidad y diseño en Argentina.',
    sameSince: 2017,
    totalRelaunches: 2,
    versions: [
      {
        year: 2010,
        name: 'Polo quinta generación',
        priceARS: 250000,
        changes: ['Lanzamiento en Argentina', 'Calidad alemana', 'Motor 1.6'],
        engine: '1.6 MSI',
        power: '105 HP',
        transmission: 'Manual 5 velocidades'
      },
      {
        year: 2014,
        name: 'Polo TSI',
        priceARS: 350000,
        changes: ['Motor turbo 1.0', 'Mayor eficiencia', 'Equipamiento mejorado'],
        engine: '1.0 TSI',
        power: '115 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2017,
        name: 'Polo sexta generación',
        priceARS: 500000,
        changes: ['Nueva plataforma MQB', 'Diseño moderno', 'Tecnología digital'],
        engine: '1.0 TSI',
        power: '115 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2021,
        name: 'Polo GTS',
        priceARS: 700000,
        changes: ['Versión deportiva', 'Motor 1.4 TSI', 'Suspensión deportiva'],
        engine: '1.4 TSI',
        power: '150 HP',
        transmission: 'Automática 7 velocidades DSG'
      }
    ]
  },
  {
    id: 'renault-sandero',
    brand: 'Renault',
    model: 'Sandero',
    category: 'hatchback',
    firstYear: 2008,
    currentYear: 2026,
    description: 'Hatchback value champion, most affordable option with good features.',
    sameSince: 2020,
    totalRelaunches: 3,
    versions: [
      {
        year: 2008,
        name: 'Sandero primera generación',
        priceARS: 150000,
        changes: ['Lanzamiento en Argentina', 'Basado en Clio', 'Motor 1.6'],
        engine: '1.6 Flex',
        power: '110 HP',
        transmission: 'Manual 5 velocidades'
      },
      {
        year: 2012,
        name: 'Sandero Stepway',
        priceARS: 220000,
        changes: ['Versión crossover', 'Suspensión elevada', 'Protecciones plásticas'],
        engine: '1.6 Flex',
        power: '110 HP',
        transmission: 'Manual 5 velocidades'
      },
      {
        year: 2014,
        name: 'Sandero segunda generación',
        priceARS: 280000,
        changes: ['Rediseño completo', 'Mayor espacio', 'Mejor equipamiento'],
        engine: '1.6 Flex',
        power: '115 HP',
        transmission: 'Automática 4 velocidades'
      },
      {
        year: 2020,
        name: 'Sandero tercera generación',
        priceARS: 400000,
        changes: ['Nueva plataforma CMF-B', 'Diseño moderno', 'Tecnología multimedia'],
        engine: '1.6 Flex',
        power: '120 HP',
        transmission: 'Automática CVT'
      }
    ]
  },
  // ===== PHASE 2 EXPANSION: MORE POPULAR MODELS =====
  {
    id: 'volkswagen-t-cross',
    brand: 'Volkswagen',
    model: 'T-Cross',
    category: 'suv',
    firstYear: 2019,
    currentYear: 2026,
    description: 'SUV urbano compacto basado en el Polo, éxito de ventas en Argentina.',
    sameSince: 2019,
    totalRelaunches: 1,
    versions: [
      {
        year: 2019,
        name: 'T-Cross Launch',
        priceARS: 750000,
        changes: ['Lanzamiento en Argentina', 'Diseño juvenil', 'Espacio versátil'],
        engine: '1.0 TSI',
        power: '115 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2021,
        name: 'T-Cross Highline',
        priceARS: 900000,
        changes: ['Equipamiento premium', 'Pantalla digital', 'Asistente de conducción'],
        engine: '1.0 TSI',
        power: '115 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2023,
        name: 'T-Cross 2023',
        priceARS: 1100000,
        changes: ['Rediseño frontal', 'Tecnología actualizada', 'Mayor seguridad'],
        engine: '1.0 TSI',
        power: '115 HP',
        transmission: 'Automática 6 velocidades'
      }
    ]
  },
  {
    id: 'chevrolet-tracker',
    brand: 'Chevrolet',
    model: 'Tracker',
    category: 'suv',
    firstYear: 2020,
    currentYear: 2026,
    description: 'SUV compacto fabricado en China, gran éxito por relación precio-calidad.',
    sameSince: 2020,
    totalRelaunches: 1,
    versions: [
      {
        year: 2020,
        name: 'Tracker Launch',
        priceARS: 700000,
        changes: ['Lanzamiento en Argentina', 'Diseño moderno', 'Tecnología conectada'],
        engine: '1.2 Turbo',
        power: '130 HP',
        transmission: 'CVT'
      },
      {
        year: 2022,
        name: 'Tracker Premier',
        priceARS: 850000,
        changes: ['Versión premium', 'Asientos de cuero', 'Sistema multimedia avanzado'],
        engine: '1.2 Turbo',
        power: '130 HP',
        transmission: 'CVT'
      },
      {
        year: 2024,
        name: 'Tracker RS',
        priceARS: 1000000,
        changes: ['Kit deportivo', 'Suspensión ajustada', 'Detalles RS'],
        engine: '1.2 Turbo',
        power: '130 HP',
        transmission: 'CVT'
      }
    ]
  },
  {
    id: 'fiat-cronos',
    brand: 'Fiat',
    model: 'Cronos',
    category: 'sedan',
    firstYear: 2018,
    currentYear: 2026,
    description: 'Sedan compacto fabricado en Argentina, éxito por precio accesible y diseño.',
    sameSince: 2018,
    totalRelaunches: 1,
    versions: [
      {
        year: 2018,
        name: 'Cronos Launch',
        priceARS: 400000,
        changes: ['Lanzamiento en Argentina', 'Diseño moderno', 'Motor Firefly'],
        engine: '1.3 Firefly',
        power: '101 HP',
        transmission: 'Manual 5 velocidades'
      },
      {
        year: 2020,
        name: 'Cronos Precision',
        priceARS: 500000,
        changes: ['Equipamiento mejorado', 'Sistema Uconnect', 'Mayor seguridad'],
        engine: '1.3 Firefly',
        power: '101 HP',
        transmission: 'Automática CVT'
      },
      {
        year: 2022,
        name: 'Cronos 2022',
        priceARS: 600000,
        changes: ['Rediseño frontal', 'Pantalla 7"', 'Asistente de arranque en pendiente'],
        engine: '1.3 Firefly',
        power: '101 HP',
        transmission: 'Automática CVT'
      }
    ]
  },
  {
    id: 'nissan-frontier',
    brand: 'Nissan',
    model: 'Frontier',
    category: 'pickup',
    firstYear: 2014,
    currentYear: 2026,
    description: 'Pickup japonesa con fuerte presencia en mercado argentino, conocida por confiabilidad.',
    sameSince: 2019,
    totalRelaunches: 2,
    versions: [
      {
        year: 2014,
        name: 'Frontier segunda generación',
        priceARS: 500000,
        changes: ['Lanzamiento en Argentina', 'Motor 2.5', 'Diseño robusto'],
        engine: '2.5',
        power: '163 HP',
        transmission: 'Manual 5 velocidades'
      },
      {
        year: 2017,
        name: 'Frontier V6',
        priceARS: 700000,
        changes: ['Motor 4.0 V6', 'Mayor potencia', 'Versión 4x4'],
        engine: '4.0 V6',
        power: '261 HP',
        transmission: 'Automática 5 velocidades'
      },
      {
        year: 2019,
        name: 'Frontier 2019',
        priceARS: 850000,
        changes: ['Rediseño frontal', 'Interior renovado', 'Sistema multimedia'],
        engine: '4.0 V6',
        power: '261 HP',
        transmission: 'Automática 5 velocidades'
      },
      {
        year: 2022,
        name: 'Frontier 2022',
        priceARS: 1100000,
        changes: ['Tecnología de seguridad', 'Asistente de conducción', 'Conectividad mejorada'],
        engine: '4.0 V6',
        power: '261 HP',
        transmission: 'Automática 5 velocidades'
      }
    ]
  },
  {
    id: 'renault-duster',
    brand: 'Renault',
    model: 'Duster',
    category: 'suv',
    firstYear: 2012,
    currentYear: 2026,
    description: 'SUV económico que revolucionó el mercado argentino por su relación precio-calidad.',
    sameSince: 2017,
    totalRelaunches: 2,
    versions: [
      {
        year: 2012,
        name: 'Duster primera generación',
        priceARS: 250000,
        changes: ['Lanzamiento en Argentina', 'Diseño robusto', 'Motor 2.0'],
        engine: '2.0 Flex',
        power: '143 HP',
        transmission: 'Manual 5 velocidades'
      },
      {
        year: 2015,
        name: 'Duster 4x4',
        priceARS: 350000,
        changes: ['Tracción 4x4', 'Suspensión elevada', 'Control de descenso'],
        engine: '2.0 Flex',
        power: '143 HP',
        transmission: 'Manual 5 velocidades'
      },
      {
        year: 2017,
        name: 'Duster segunda generación',
        priceARS: 450000,
        changes: ['Rediseño completo', 'Interior renovado', 'Motor 1.6'],
        engine: '1.6 Flex',
        power: '120 HP',
        transmission: 'Automática CVT'
      },
      {
        year: 2021,
        name: 'Duster 2021',
        priceARS: 600000,
        changes: ['Diseño actualizado', 'Tecnología multimedia', 'Mayor seguridad'],
        engine: '1.6 Flex',
        power: '120 HP',
        transmission: 'Automática CVT'
      }
    ]
  }
]

// Función para calcular precio en dólares blue
export function calculateBluePrice(priceARS: number, blueRate: number = 1400): number {
  return priceARS / blueRate
}

// Función para calcular precio con impuestos
export function calculatePriceWithTaxes(priceARS: number): number {
  // Impuestos aproximados en Argentina para vehículos
  const taxes = {
    iva: 0.21, // 21% IVA
    ingresosBrutos: 0.03, // 3% ingresos brutos
    impuestoInterno: 0.20, // 20% impuesto interno (varía por cilindrada)
    tasaMunicipal: 0.02, // 2% tasa municipal
  }
  
  const totalTaxRate = taxes.iva + taxes.ingresosBrutos + taxes.impuestoInterno + taxes.tasaMunicipal
  return priceARS * (1 + totalTaxRate)
}

// Obtener vehículo por ID
export function getVehicleById(id: string): Vehicle | undefined {
  return vehicles.find(vehicle => vehicle.id === id)
}

// Obtener todos los vehículos
export function getAllVehicles(): Vehicle[] {
  return vehicles
}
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

export function calculateBluePrice(priceARS: number, blueRate: number = 1400): number {
  return Math.round(priceARS / blueRate)
}

export function calculatePriceWithTaxes(priceARS: number): number {
  // Impuestos en Argentina: IVA 21% + Interno 20% + Ing Brutos 3% + Municipal 2% = 46%
  return Math.round(priceARS * 1.46)
}

export function getAllVehicles(): Vehicle[] {
  return vehicles
}

export function getVehicleById(id: string): Vehicle | undefined {
  return vehicles.find(v => v.id === id)
}

export const vehicles: Vehicle[] = [
  {
    id: 'volkswagen-amarok',
    brand: 'Volkswagen',
    model: 'Amarok',
    category: 'pickup',
    firstYear: 2010,
    currentYear: 2026,
    description: 'Pickup mediana alemana, líder en su segmento en Argentina. Segunda generación desde 2010 con múltiples actualizaciones.',
    sameSince: 2014,
    totalRelaunches: 5,
    versions: [
      // ===== SEGUNDA GENERACIÓN (2010-presente) =====
      
      // 2014 - Lanzamiento segunda generación en Argentina
      {
        year: 2014,
        name: 'Amarok Trendline',
        priceARS: 14998500, // ~$15M ARS (realista)
        changes: [
          'Nueva generación (segunda)',
          'Diseño más moderno y robusto',
          'Motor 2.0 TDI de 163 HP',
          'Interior renovado con mejor calidad',
          'Mayor espacio en cabina'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2014+trendline+argentina&tbm=isch',
        engine: '2.0 TDI',
        power: '163 HP',
        transmission: 'Manual 6 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2014,
        name: 'Amarok Highline',
        priceARS: 18331500, // ~$18.3M ARS (realista)
        changes: [
          'Versión full equipamiento',
          'Asientos de cuero',
          'Sistema de infoentretenimiento con pantalla',
          'Luces LED diurnas',
          'Control de crucero'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2014+highline+argentina&tbm=isch',
        engine: '2.0 TDI',
        power: '163 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      
      // 2016 - Actualización media
      {
        year: 2016,
        name: 'Amarok Trendline',
        priceARS: 20000500, // ~$20M ARS (realista)
        changes: [
          'Actualización tecnológica',
          'Nuevo sistema multimedia',
          'Mejoras en seguridad (más airbags)',
          'Nuevos colores disponibles',
          'Asistente de arranque en pendiente'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2016+trendline+argentina&tbm=isch',
        engine: '2.0 TDI',
        power: '163 HP',
        transmission: 'Manual 6 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2016,
        name: 'Amarok Highline',
        priceARS: 23077500, // ~$23M ARS (realista)
        changes: [
          'Sistema multimedia avanzado',
          'Cámara de retroceso',
          'Asientos calefaccionados',
          'Sensores de estacionamiento',
          'Llantas de aleación 18"'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2016+highline+argentina&tbm=isch',
        engine: '2.0 TDI',
        power: '163 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      
      // 2018 - Llegada del motor V6
      {
        year: 2018,
        name: 'Amarok V6 Trendline',
        priceARS: 29996500, // ~$30M ARS (realista)
        changes: [
          'Nuevo motor 3.0 V6 TDI',
          '224 HP de potencia',
          '550 Nm de torque',
          'Asistente de remolque',
          'Control de crucero adaptativo'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2018+v6+trendline+argentina&tbm=isch',
        engine: '3.0 V6 TDI',
        power: '224 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2018,
        name: 'Amarok V6 Highline',
        priceARS: 33525500, // ~$33.5M ARS (realista)
        changes: [
          'Paquete premium completo',
          'Sistema de sonido premium',
          'Asientos de cuero ventilados',
          'Techo panorámico',
          'Asistente de cambio de carril'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2018+v6+highline+argentina&tbm=isch',
        engine: '3.0 V6 TDI',
        power: '224 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      {
        year: 2018,
        name: 'Amarok Extreme',
        priceARS: 45001000, // ~$45M ARS (realista)
        changes: [
          'Suspensión elevada',
          'Neumáticos todo terreno',
          'Barra antivuelco',
          'Protecciones de chasis',
          'Diferencial autoblocante'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2018+extreme+argentina&tbm=isch',
        engine: '3.0 V6 TDI',
        power: '224 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'extreme'
      },
      
      // 2020 - Versión Extreme
      {
        year: 2020,
        name: 'Amarok V6 258HP',
        priceARS: 45001000, // ~$45M ARS (realista)
        changes: [
          'Motor V6 258 HP (actualizado)',
          '580 Nm de torque',
          'Digital Cockpit',
          'Pantalla touch 8"',
          'Asistente de conducción nivel 1'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2020+v6+argentina&tbm=isch',
        engine: '3.0 V6 TDI',
        power: '258 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'extreme'
      },
      
      // 2023 - Final Edition (última antes de nueva generación)
      {
        year: 2023,
        name: 'Amarok Final Edition Trendline',
        priceARS: 55005000, // ~$55M ARS (realista)
        changes: [
          'Edición especial de despedida',
          'Acabados exclusivos',
          'Badge "Final Edition"',
          'Tapizados especiales',
          'Llantas exclusivas'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2023+trendline+argentina&tbm=isch',
        engine: '3.0 V6 TDI',
        power: '258 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2023,
        name: 'Amarok Final Edition Highline',
        priceARS: 60505500, // ~$60.5M ARS (realista)
        changes: [
          'Paquete premium Final Edition',
          'Sistema de sonido Harman Kardon',
          'Asientos masajeadores',
          'Pantalla digital 12.3"',
          'Asistente de conducción nivel 2'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2023+highline+argentina&tbm=isch',
        engine: '3.0 V6 TDI',
        power: '258 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      
      // ===== TERCERA GENERACIÓN (2025+) =====
      
      // 2025 - Nueva generación (basada en Ford Ranger)
      {
        year: 2025,
        name: 'Amarok Trendline 2025',
        priceARS: 55000000, // ~$55M ARS (correcto)
        changes: [
          'Nueva generación (tercera)',
          'Plataforma compartida con Ford Ranger',
          'Diseño completamente nuevo',
          'Tecnología actualizada',
          'Mayor espacio interior'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2025+trendline+argentina&tbm=isch',
        engine: '2.0 TDI',
        power: '204 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2025,
        name: 'Amarok Highline 2025',
        priceARS: 65000000, // ~$65M ARS (correcto)
        changes: [
          'Equipamiento premium',
          'Sistema de infoentretenimiento digital 12"',
          'Asistente de conducción nivel 2',
          'Pantalla digital instrumentos',
          'Conectividad completa'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2025+highline+argentina&tbm=isch',
        engine: '2.0 TDI',
        power: '204 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'highline'
      },
      
      // 2026 - Actualización anual
      {
        year: 2026,
        name: 'Amarok Trendline 2026',
        priceARS: 58000000, // ~$58M ARS (correcto)
        changes: [
          'Actualización anual',
          'Nuevos colores disponibles',
          'Mejoras en seguridad',
          'Sistema multimedia actualizado',
          'Mayor eficiencia energética'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2026+trendline+argentina&tbm=isch',
        engine: '2.0 TDI',
        power: '204 HP',
        transmission: 'Automática 8 velocidades',
        versionType: 'trendline'
      },
      {
        year: 2026,
        name: 'Amarok Highline 2026',
        priceARS: 68000000, // ~$68M ARS (correcto)
        changes: [
          'Actualización premium',
          'Nuevas funciones de conectividad',
          'Sistema de sonido mejorado',
          'Asistente de parking mejorado',
          'Actualizaciones over-the-air'
        ],
        imageUrl: 'https://www.google.com/search?q=volkswagen+amarok+2026+highline+argentina&tbm=isch',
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
    description: 'Pickup japonesa legendaria, conocida por su durabilidad y confiabilidad en condiciones extremas.',
    sameSince: 2015,
    totalRelaunches: 4,
    versions: [
      {
        year: 2015,
        name: 'Hilux SR',
        priceARS: 400000,
        changes: ['Nueva generación', 'Diseño más moderno', 'Mejor eficiencia de combustible'],
        engine: '2.8 Turbo Diesel',
        power: '177 HP',
        transmission: 'Manual 6 velocidades'
      },
      {
        year: 2018,
        name: 'Hilux SR5',
        priceARS: 600000,
        changes: ['Actualización de seguridad', 'Sistema multimedia', 'Asientos de cuero'],
        engine: '2.8 Turbo Diesel',
        power: '204 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2021,
        name: 'Hilux GR Sport',
        priceARS: 900000,
        changes: ['Versión deportiva', 'Suspensión mejorada', 'Aerodinámica optimizada'],
        engine: '2.8 Turbo Diesel',
        power: '224 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2024,
        name: 'Hilux 2024',
        priceARS: 1200000,
        changes: ['Rediseño completo', 'Tecnología híbrida', 'Conectividad mejorada'],
        engine: '2.8 Turbo Diesel Hybrid',
        power: '250 HP',
        transmission: 'Automática 10 velocidades'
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
    description: 'Pickup americana con diseño robusto y tecnología avanzada, rival directo del Amarok.',
    sameSince: 2015,
    totalRelaunches: 3,
    versions: [
      {
        year: 2015,
        name: 'Ranger XL',
        priceARS: 350000,
        changes: ['Nueva plataforma', 'Motor 3.2 Diesel', 'Capacidad de carga mejorada'],
        engine: '3.2 Diesel',
        power: '200 HP',
        transmission: 'Manual 6 velocidades'
      },
      {
        year: 2018,
        name: 'Ranger XLT',
        priceARS: 550000,
        changes: ['Actualización de diseño', 'Sistema SYNC 3', 'Asistente de estacionamiento'],
        engine: '3.2 Diesel',
        power: '200 HP',
        transmission: 'Automática 6 velocidades'
      },
      {
        year: 2022,
        name: 'Ranger Wildtrak',
        priceARS: 850000,
        changes: ['Versión aventura', 'Suspensión especial', 'Equipamiento off-road'],
        engine: '3.0 V6 Diesel',
        power: '240 HP',
        transmission: 'Automática 10 velocidades'
      },
      {
        year: 2025,
        name: 'Ranger 2025',
        priceARS: 1100000,
        changes: ['Nueva generación', 'Plataforma compartida con Amarok', 'Tecnología eléctrica'],
        engine: '3.0 V6 Diesel',
        power: '258 HP',
        transmission: 'Automática 10 velocidades'
      }
    ]
  },
  {
    id: 'fiat-toro',
    brand: 'Fiat',
    model: 'Toro',
    category: 'pickup',
    firstYear: 2016,
    currentYear: 2026,
    description: 'Pickup urbana brasileña, combina estilo SUV con utilidad de pickup.',
    sameSince: 2016,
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
        year: 2021,
        name: 'Toro Volcano',
        priceARS: 900000,
        changes: ['Versión tope de gama', 'Asientos de cuero', 'Sistema multimedia premium'],
        engine: '2.0 Turbo Diesel',
        power: '190 HP',
        transmission: 'Automática 9 velocidades'
      },
      {
        year: 2024,
        name: 'Toro 2024',
        priceARS: 1200000,
        changes: ['Rediseño completo', 'Tecnología híbrida', 'Conectividad mejorada'],
        engine: '2.0 Turbo Diesel Hybrid',
        power: '210 HP',
        transmission: 'Automática 9 velocidades'
      }
    ]
  }
]
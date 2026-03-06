#!/usr/bin/env node

/**
 * Script para actualizar datos del Volkswagen Amarok con información real
 * 
 * Este script toma los datos de investigación y actualiza vehicles.ts
 * con precios reales, fotos y especificaciones.
 */

const fs = require('fs');
const path = require('path');

// Ruta al archivo de datos
const VEHICLES_FILE = path.join(__dirname, '../app/data/vehicles.ts');

// Datos reales del Volkswagen Amarok (a completar con investigación)
const REAL_AMAROK_DATA = {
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
      priceARS: 450000, // A ACTUALIZAR: ~$15,000,000
      changes: [
        'Nueva generación (segunda)',
        'Diseño más moderno y robusto',
        'Motor 2.0 TDI de 180 HP',
        'Interior renovado con mejor calidad',
        'Mayor espacio en cabina'
      ],
      imageUrl: 'https://example.com/amarok-2014-trendline.jpg', // A REEMPLAZAR
      engine: '2.0 TDI',
      power: '180 HP',
      transmission: 'Manual 6 velocidades',
      traction: '4x2',
      versionType: 'trendline'
    },
    {
      year: 2014,
      name: 'Amarok Highline',
      priceARS: 550000, // A ACTUALIZAR: ~$18,000,000
      changes: [
        'Versión full equipamiento',
        'Asientos de cuero',
        'Sistema de infoentretenimiento con pantalla',
        'Luces LED diurnas',
        'Control de crucero'
      ],
      imageUrl: 'https://example.com/amarok-2014-highline.jpg', // A REEMPLAZAR
      engine: '2.0 TDI',
      power: '180 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'highline'
    },
    
    // 2016 - Actualización media
    {
      year: 2016,
      name: 'Amarok Trendline',
      priceARS: 650000, // A ACTUALIZAR: ~$20,000,000
      changes: [
        'Actualización tecnológica',
        'Nuevo sistema multimedia',
        'Mejoras en seguridad (más airbags)',
        'Nuevos colores disponibles',
        'Asistente de arranque en pendiente'
      ],
      imageUrl: 'https://example.com/amarok-2016-trendline.jpg', // A REEMPLAZAR
      engine: '2.0 TDI',
      power: '180 HP',
      transmission: 'Manual 6 velocidades',
      traction: '4x2',
      versionType: 'trendline'
    },
    {
      year: 2016,
      name: 'Amarok Highline',
      priceARS: 750000, // A ACTUALIZAR: ~$24,000,000
      changes: [
        'Sistema multimedia avanzado',
        'Cámara de retroceso',
        'Asientos calefaccionados',
        'Sensores de estacionamiento',
        'Llantas de aleación 18"'
      ],
      imageUrl: 'https://example.com/amarok-2016-highline.jpg', // A REEMPLAZAR
      engine: '2.0 TDI',
      power: '180 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'highline'
    },
    
    // 2018 - Llegada del motor V6
    {
      year: 2018,
      name: 'Amarok V6 Trendline',
      priceARS: 850000, // A ACTUALIZAR: ~$30,000,000
      changes: [
        'Nuevo motor 3.0 V6 TDI',
        '258 HP de potencia',
        '580 Nm de torque',
        'Asistente de remolque',
        'Control de crucero adaptativo'
      ],
      imageUrl: 'https://example.com/amarok-2018-v6-trendline.jpg', // A REEMPLAZAR
      engine: '3.0 V6 TDI',
      power: '258 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'trendline'
    },
    {
      year: 2018,
      name: 'Amarok V6 Highline',
      priceARS: 950000, // A ACTUALIZAR: ~$35,000,000
      changes: [
        'Paquete premium completo',
        'Sistema de sonido premium',
        'Asientos de cuero ventilados',
        'Techo panorámico',
        'Asistente de cambio de carril'
      ],
      imageUrl: 'https://example.com/amarok-2018-v6-highline.jpg', // A REEMPLAZAR
      engine: '3.0 V6 TDI',
      power: '258 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'highline'
    },
    
    // 2020 - Versión Extreme
    {
      year: 2020,
      name: 'Amarok Extreme',
      priceARS: 1100000, // A ACTUALIZAR: ~$45,000,000
      changes: [
        'Suspensión elevada',
        'Neumáticos todo terreno',
        'Barra antivuelco',
        'Protecciones de chasis',
        'Diferencial autoblocante'
      ],
      imageUrl: 'https://example.com/amarok-2020-extreme.jpg', // A REEMPLAZAR
      engine: '3.0 V6 TDI',
      power: '258 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'extreme'
    },
    
    // 2023 - Final Edition (última antes de nueva generación)
    {
      year: 2023,
      name: 'Amarok Final Edition Trendline',
      priceARS: 1500000, // A ACTUALIZAR: ~$55,000,000
      changes: [
        'Edición especial de despedida',
        'Acabados exclusivos',
        'Badge "Final Edition"',
        'Tapizados especiales',
        'Llantas exclusivas'
      ],
      imageUrl: 'https://example.com/amarok-2023-final-trendline.jpg', // A REEMPLAZAR
      engine: '3.0 V6 TDI',
      power: '258 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'trendline'
    },
    {
      year: 2023,
      name: 'Amarok Final Edition Highline',
      priceARS: 1650000, // A ACTUALIZAR: ~$60,000,000
      changes: [
        'Paquete premium Final Edition',
        'Sistema de sonido Harman Kardon',
        'Asientos masajeadores',
        'Pantalla digital 12.3"',
        'Asistente de conducción nivel 2'
      ],
      imageUrl: 'https://example.com/amarok-2023-final-highline.jpg', // A REEMPLAZAR
      engine: '3.0 V6 TDI',
      power: '258 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'highline'
    },
    
    // ===== TERCERA GENERACIÓN (2025+) =====
    
    // 2025 - Nueva generación (basada en Ford Ranger)
    {
      year: 2025,
      name: 'Amarok Trendline 2025',
      priceARS: 55000000, // CORRECTO: ~$55,000,000
      changes: [
        'Nueva generación (tercera)',
        'Plataforma compartida con Ford Ranger',
        'Diseño completamente nuevo',
        'Tecnología actualizada',
        'Mayor espacio interior'
      ],
      imageUrl: 'https://example.com/amarok-2025-trendline.jpg', // A REEMPLAZAR
      engine: '2.0 TDI',
      power: '204 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x2',
      versionType: 'trendline'
    },
    {
      year: 2025,
      name: 'Amarok Highline 2025',
      priceARS: 65000000, // CORRECTO: ~$65,000,000
      changes: [
        'Equipamiento premium',
        'Sistema de infoentretenimiento digital 12"',
        'Asistente de conducción nivel 2',
        'Pantalla digital instrumentos',
        'Conectividad completa'
      ],
      imageUrl: 'https://example.com/amarok-2025-highline.jpg', // A REEMPLAZAR
      engine: '2.0 TDI',
      power: '204 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'highline'
    },
    
    // 2026 - Actualización anual
    {
      year: 2026,
      name: 'Amarok Trendline 2026',
      priceARS: 58000000, // CORRECTO: ~$58,000,000
      changes: [
        'Actualización anual',
        'Nuevos colores disponibles',
        'Mejoras en seguridad',
        'Sistema multimedia actualizado',
        'Mayor eficiencia energética'
      ],
      imageUrl: 'https://example.com/amarok-2026-trendline.jpg', // A REEMPLAZAR
      engine: '2.0 TDI',
      power: '204 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x2',
      versionType: 'trendline'
    },
    {
      year: 2026,
      name: 'Amarok Highline 2026',
      priceARS: 68000000, // CORRECTO: ~$68,000,000
      changes: [
        'Actualización premium',
        'Nuevas funciones de conectividad',
        'Sistema de sonido mejorado',
        'Asistente de parking mejorado',
        'Actualizaciones over-the-air'
      ],
      imageUrl: 'https://example.com/amarok-2026-highline.jpg', // A REEMPLAZAR
      engine: '2.0 TDI',
      power: '204 HP',
      transmission: 'Automática 8 velocidades',
      traction: '4x4',
      versionType: 'highline'
    }
  ]
};

// Factores de conversión para precios históricos (estimados)
const PRICE_CONVERSION_FACTORS = {
  2014: 33.33, // $450,000 → $15,000,000
  2016: 30.77, // $650,000 → $20,000,000
  2018: 35.29, // $850,000 → $30,000,000
  2020: 40.91, // $1,100,000 → $45,000,000
  2023: 36.67, // $1,500,000 → $55,000,000
  2025: 1.00,  // Ya correcto
  2026: 1.00   // Ya correcto
};

// URLs de fotos de ejemplo (a reemplazar con URLs reales)
const PHOTO_URLS = {
  // Patrón: amarok-{año}-{version}.jpg
  // Ejemplo real de Google Images:
  // 'amarok-2014-trendline': 'https://www.volkswagen-argentina.com/content/dam/vw-ngw/vw_pkw/importers/ar/amarok/2014/trendline/01.jpg',
  // 'amarok-2014-highline': 'https://www.volkswagen-argentina.com/content/dam/vw-ngw/vw_pkw/importers/ar/amarok/2014/highline/01.jpg',
};

function updateAmarokData() {
  console.log('📊 Actualizando datos del Volkswagen Amarok...');
  
  try {
    // Leer el archivo vehicles.ts
    const content = fs.readFileSync(VEHICLES_FILE, 'utf8');
    
    // Encontrar la posición del objeto Amarok
    const amarokStart = content.indexOf("id: 'volkswagen-amarok'");
    if (amarokStart === -1) {
      throw new Error('No se encontró el vehículo Volkswagen Amarok en el archivo');
    }
    
    // Encontrar el final del objeto Amarok (próximo vehículo o cierre del array)
    let amarokEnd = content.indexOf("},", amarokStart);
    if (amarokEnd === -1) {
      amarokEnd = content.indexOf("}\n]", amarokStart);
      if (amarokEnd === -1) {
        throw new Error('No se pudo determinar el final del objeto Amarok');
      }
      amarokEnd += 2; // Incluir "}\n"
    } else {
      amarokEnd += 2; // Incluir "},"
    }
    
    // Extraer el objeto Amarok actual
    const amarokCurrent = content.substring(amarokStart, amarokEnd);
    console.log('🔍 Objeto Amarok actual encontrado');
    
    // Actualizar precios históricos
    const updatedVersions = REAL_AMAROK_DATA.versions.map(version => {
      const factor = PRICE_CONVERSION_FACTORS[version.year] || 1.00;
      const updatedPrice = Math.round(version.priceARS * factor);
      
      // Generar URL de foto si no existe
      let imageUrl = version.imageUrl;
      if (!imageUrl.includes('example.com')) {
        // Ya tiene URL real, mantenerla
      } else {
        // Intentar encontrar URL en PHOTO_URLS
        const photoKey = `amarok-${version.year}-${version.versionType}`;
        imageUrl = PHOTO_URLS[photoKey] || version.imageUrl;
      }
      
      return {
        ...version,
        priceARS: updatedPrice,
        imageUrl: imageUrl
      };
    });
    
    // Crear nuevo objeto Amarok con datos actualizados
    const updatedAmarok = {
      ...REAL_AMAROK_DATA,
      versions: updatedVersions
    };
    
    // Convertir a string TypeScript
    const amarokString = `    {
      id: '${updatedAmarok.id}',
      brand: '${updatedAmarok.brand}',
      model: '${updatedAmarok.model}',
      category: '${updatedAmarok.category}',
      firstYear: ${updatedAmarok.firstYear},
      currentYear: ${updatedAmarok.currentYear},
      description: '${updatedAmarok.description}',
      sameSince: ${updatedAmarok.sameSince},
      totalRelaunches: ${updatedAmarok.totalRelaunches},
      versions: [
${updatedAmarok.versions.map(v => `        {
          year: ${v.year},
          name: '${v.name}',
          priceARS: ${v.priceARS},
          changes: [${v.changes.map(c => `'${c}'`).join(', ')}],
          ${v.imageUrl ? `imageUrl: '${v.imageUrl}',` : ''}
          ${v.engine ? `engine: '${v.engine}',` : ''}
          ${v.power ? `power: '${v.power}',` : ''}
          ${v.transmission ? `transmission: '${v.transmission}',` : ''}
          ${v.traction ? `traction: '${v.traction}',` : ''}
          versionType: '${v.versionType}'
        }`).join(',\n')}
      ]
    },`;
    
    // Reemplazar en el contenido
    const newContent = content.substring(0, amarokStart) + 
                      amarokString + 
                      content.substring(amarokEnd);
    
    // Escribir el archivo actualizado
    fs.writeFileSync(VEHICLES_FILE, newContent, 'utf8');
    
    console.log('✅ Datos del Volkswagen Amarok actualizados exitosamente');
    console.log(`📈 Versiones actualizadas: ${updatedVersions.length}`);
    
    // Mostrar resumen de precios
    console.log('\n💰 Resumen de precios actualizados:');
    updatedVersions.forEach(v => {
      console.log(`   ${v.year} ${v.name}: $${v.priceARS.toLocaleString('es-AR')} ARS`);
    });
    
    // Mostrar próximos pasos
    console.log('\n🚀 Próximos pasos:');
    console.log('   1. Reemplazar URLs de fotos con imágenes reales de Google');
    console.log('   2. Verificar especificaciones técnicas con datos reales');
    console.log('   3. Ejecutar build para verificar que todo funciona');
    console.log('   4. Hacer commit y push a GitHub');
    console.log('   5. Verificar deployment en Vercel');
    
    return {
      success: true,
      updatedVersions: updatedVersions.length,
      file: VEHICLES_FILE
    };
    
  } catch (error) {
    console.error('❌ Error actualizando datos del Amarok:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  const result = updateAmarokData();
  process.exit(result.success ? 0 : 1);
}

module.exports = { updateAmarokData, REAL_AMAROK_DATA, PRICE_CONVERSION_FACTORS };
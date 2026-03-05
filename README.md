# Autos Argentina - Comparación de precios en dólar blue

Aplicación Next.js para comparar autos y camionetas argentinas con sus versiones anteriores. 
Calcula precios en dólar blue con impuestos incluidos y expone cómo los fabricantes relanzan 
el mismo vehículo con cambios mínimos.

## 🚀 Características principales

- **Comparación de vehículos**: Analiza pickups, SUVs y autos con sus versiones históricas
- **Precios en dólar blue**: Calcula precios actualizados con tasa configurable
- **Cálculo de impuestos**: Incluye IVA, impuesto interno, ingresos brutos y tasas municipales
- **Análisis de relanzamientos**: Muestra cuántos años lleva un vehículo con la misma plataforma
- **Gráficos interactivos**: Visualización de evolución de precios y comparativas
- **Escenarios de simulación**: Simula cambios en el dólar blue y su impacto en precios

## 📊 Vehículos incluidos

- **Volkswagen Amarok**: Misma plataforma desde 2014 (5 relanzamientos)
- **Toyota Hilux**: Misma plataforma desde 2015 (4 relanzamientos)  
- **Ford Ranger**: Misma plataforma desde 2019 (3 relanzamientos)
- **Chevrolet S10**: Misma plataforma desde 2017 (3 relanzamientos)

## 🛠️ Tecnologías utilizadas

- **Next.js 14** con App Router
- **React 18** con TypeScript
- **Tailwind CSS** para estilos
- **Recharts** para gráficos interactivos
- **Lucide React** para iconos
- **Vercel** para deployment

## 🚀 Cómo ejecutar localmente

1. Clonar el repositorio:
```bash
git clone <repo-url>
cd autos-argentina
```

2. Instalar dependencias:
```bash
npm install
# o
yarn install
```

3. Ejecutar en desarrollo:
```bash
npm run dev
# o
yarn dev
```

4. Abrir en el navegador:
```
http://localhost:3000
```

## 📱 Páginas principales

### 🏠 Inicio (`/`)
- Grid de vehículos disponibles
- Resumen de precios en dólar blue
- Estadísticas de relanzamientos
- Alertas sobre vehículos sin cambios estructurales

### 🔄 Comparar (`/comparar`)
- Selección de hasta 4 vehículos
- Comparación lado a lado
- Gráficos de precios y evolución
- Tabla comparativa detallada
- Análisis de mejor/peor relación precio-antigüedad

### 💰 Precios (`/precios`)
- Calculadora interactiva de dólar blue
- Ajuste de tasas de impuestos
- Gráficos de impacto del dólar blue
- Escenarios optimista/pesimista
- Evolución histórica del dólar blue

### 🚗 Detalle de vehículo (`/vehiculo/[id]`)
- Timeline de versiones
- Gráfico de evolución de precios
- Especificaciones técnicas
- Análisis de cambios entre versiones
- Cálculo detallado de impuestos

## 📈 Métricas clave

1. **Años sin cambios**: Cuántos años lleva un vehículo con la misma plataforma
2. **Relanzamientos**: Cuántas veces fue presentado como "nueva versión"
3. **Precio base ARS**: Precio de lista oficial
4. **Precio USD**: Conversión a dólar blue
5. **Precio con impuestos**: Incluye todos los impuestos argentinos
6. **Relación precio/antigüedad**: Precio dividido por años sin cambios

## 🎯 Propósito del proyecto

Esta aplicación expone una realidad del mercado automotor argentino: muchos fabricantes 
mantienen la misma plataforma por años, haciendo solo cambios cosméticos (luces, parrilla, 
interior) y presentan el vehículo como "nueva generación". 

**Ejemplos:**
- Volkswagen Amarok: Básicamente la misma desde 2014
- Toyota Hilux: Misma plataforma desde 2015
- Ford Ranger: Comparte plataforma con Amarok desde 2022

## 🔧 Configuración

### Variables de entorno
```bash
# Dólar blue por defecto
NEXT_PUBLIC_DEFAULT_BLUE_RATE=1250

# Tasa de impuestos por defecto (46% = 0.46)
NEXT_PUBLIC_DEFAULT_TAX_RATE=0.46
```

### Personalización
- Agregar nuevos vehículos en `app/data/vehicles.ts`
- Modificar tasas de impuestos en `calculatePriceWithTaxes()`
- Actualizar datos históricos del dólar blue en `PricesPage`

## 📄 Licencia

MIT License - Ver [LICENSE](LICENSE) para más detalles.

## 🤝 Contribuir

1. Fork el repositorio
2. Crear una rama para tu feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abrir un Pull Request

## 📞 Contacto

Para sugerencias, reportes de bugs o colaboración:
- Abrir un issue en GitHub
- Proponer nuevos vehículos para analizar
- Sugerir mejoras en los cálculos

---

**Nota**: Los precios son estimativos y pueden variar. El dólar blue se obtiene de fuentes públicas.
Esta plataforma tiene fines educativos y de análisis del mercado automotor argentino.
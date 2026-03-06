# ANÁLISIS DETECTIVE: VOLKSWAGEN AMAROK

**Fecha:** 5 de marzo 2026  
**Estado:** Investigación en curso  
**Sitio actual:** https://autos-argentina.vercel.app/vehiculo/volkswagen-amarok

---

## 🎯 PROBLEMAS IDENTIFICADOS

### 1. **PRECIOS IRREALES**
- **2014:** $450,000 ARS (debería ser ~$15,000,000 ARS)
- **2023:** $1,500,000 ARS (debería ser ~$55,000,000 ARS)
- **2025-2026:** $55-68M ARS (correcto, pero inconsistente con histórico)

### 2. **COMPARACIÓN INCORRECTA**
- Mezcla Trendline 2014 con Highline 2016 con Extreme 2020
- No permite comparar Trendline 2023 vs Trendline 2024
- "+1 cambios más" no muestra información completa

### 3. **DÓLAR BLUE DESACTUALIZADO**
- Hardcodeado: $1,250 ARS/USD
- Actual: $1,400 ARS/USD (venta), $1,380 ARS/USD (compra)
- Fuente: cronista.com (5/3/2026)

### 4. **FALTAN FOTOS**
- No hay imágenes reales por año/versión
- Necesitamos fotos de Google para cada combinación

---

## 🔍 INVESTIGACIÓN EN CURSO

### **Agente Detective Asignado:**
- **Task:** Investigación detallada de todas las versiones Amarok (2010-2026)
- **Focus:** Mercado argentino específico
- **Output:** Tabla con precios reales, especificaciones, cambios, fotos

### **Qué está investigando:**
1. **Precios reales por año/versión** (Trendline, Highline, Extreme, etc.)
2. **Especificaciones técnicas** (motor, potencia, transmisión, consumo)
3. **Cambios principales** (mínimo 3 específicos por versión)
4. **Fotos por año/versión** (URLs de imágenes reales)
5. **Disponibilidad en Argentina** (qué versiones se vendieron)

---

## 🛠️ SOLUCIONES IMPLEMENTADAS

### 1. **NUEVA INTERFAZ DE COMPARACIÓN**
**Archivo:** `app/vehiculo/[id]/page-improved.tsx`

**Características:**
- ✅ **Filtro por trim level:** Seleccionar Trendline, Highline, etc.
- ✅ **Comparación pura:** Trendline vs Trendline, Highline vs Highline
- ✅ **Gráficos separados:** Evolución por versión
- ✅ **Dólar blue actualizado:** $1,400/$1,380
- ✅ **Mostrar todos los cambios:** Opción para ver lista completa
- ✅ **Análisis financiero:** Rango de precios, diferencia porcentual

### 2. **ESTRUCTURA DE DATOS MEJORADA**
**Archivo:** `app/data/vehicles.ts`

**Ya tiene:**
- ✅ `versionType` field (trendline, highline, extreme, sport, custom)
- ✅ Separación por trim levels en datos
- ✅ Precios 2025-2026 realistas (~55-68M ARS)

**Falta:**
- ❌ Precios históricos reales (2014-2023)
- ❌ Fotos por año/versión
- ❌ Especificaciones completas

---

## 📊 PLAN DE ACCIÓN

### **FASE 1: INVESTIGACIÓN (AHORA)**
1. **Esperar resultados** del agente detective
2. **Validar datos** con fuentes confiables
3. **Recopilar fotos** por año/versión

### **FASE 2: ACTUALIZACIÓN DE DATOS**
1. **Corregir precios históricos** con datos reales
2. **Agregar fotos** a cada `VehicleVersion`
3. **Completar especificaciones** (motor, potencia, etc.)

### **FASE 3: IMPLEMENTACIÓN**
1. **Reemplazar página actual** con `page-improved.tsx`
2. **Actualizar cálculos** con dólar blue $1,400
3. **Testear comparaciones** Trendline vs Trendline

### **FASE 4: DEPLOYMENT**
1. **Commit cambios** al repositorio
2. **Verificar deployment** automático en Vercel
3. **Validar funcionalidad** en producción

---

## 🎨 MEJORAS DE INTERFAZ IMPLEMENTADAS

### **1. Filtro Inteligente**
```tsx
<TrimLevelFilter
  availableTrims={['Trendline', 'Highline', 'Extreme']}
  activeTrims={selectedTrims}
  onTrimChange={setSelectedTrims}
  showCompareMode={true}
/>
```

### **2. Gráficos de Comparación**
- **Líneas separadas** por trim level
- **Barras comparativas** para versiones actuales
- **Tooltips** con precios formateados

### **3. Visualización por Año**
```tsx
// Agrupado por año
2014:
  - Amarok Trendline ($15M ARS)
  - Amarok Highline ($18M ARS)

2016:
  - Amarok Trendline ($20M ARS)
  - Amarok Highline ($24M ARS)
```

### **4. Análisis Financiero**
- **Rango de precios:** Mínimo, promedio, máximo
- **Diferencia porcentual** entre versiones
- **Cálculo con impuestos** (+46% total)

---

## 🔗 DATOS DE MERCADO ACTUAL

### **Dólar Blue (5/3/2026):**
- **Compra:** $1,380 ARS/USD
- **Venta:** $1,400 ARS/USD
- **Fuente:** cronista.com

### **Precios Estimados Amarok 2026:**
- **Trendline:** ~$55,000,000 ARS
- **Highline:** ~$65,000,000 ARS
- **Extreme/V6:** ~$70,000,000 ARS

### **Impuestos en Argentina:**
- IVA: 21%
- Impuesto Interno: 20%
- Ingresos Brutos: 3%
- Tasa Municipal: 2%
- **Total:** +46%

---

## 🚀 PRÓXIMOS PASOS INMEDIATOS

### **1. Esperar Investigación**
- Agente detective completando recopilación de datos
- Validación cruzada con múltiples fuentes
- Recopilación de URLs de fotos

### **2. Actualizar `vehicles.ts`**
```typescript
// Ejemplo de datos corregidos
{
  year: 2014,
  name: 'Amarok Trendline',
  priceARS: 15000000, // $15M ARS (real)
  changes: ['Nueva generación', 'Motor 2.0 TDI', 'Diseño renovado'],
  imageUrl: 'https://example.com/amarok-2014-trendline.jpg',
  engine: '2.0 TDI',
  power: '180 HP',
  transmission: 'Manual 6 velocidades',
  versionType: 'trendline'
}
```

### **3. Deployment**
- Reemplazar `page.tsx` con `page-improved.tsx`
- Commit y push a GitHub
- Verificar deployment automático en Vercel

---

## 📈 MÉTRICAS DE ÉXITO

### **Técnicas:**
- ✅ Comparación correcta Trendline vs Trendline
- ✅ Precios reales del mercado argentino
- ✅ Dólar blue actualizado
- ✅ Fotos por año/versión
- ✅ Todos los cambios visibles

### **Usabilidad:**
- ✅ Filtro intuitivo por trim level
- ✅ Gráficos claros de comparación
- ✅ Análisis financiero útil
- ✅ Mobile responsive

### **Negocio:**
- ✅ Datos confiables para toma de decisiones
- ✅ Transparencia en precios e impuestos
- ✅ Valor educativo sobre mercado automotor

---

## 🕵️‍♂️ ENFOQUE DETECTIVE

### **Principios:**
1. **Sin alucinaciones:** Solo datos verificados
2. **Fuentes confiables:** Concesionarios oficiales, revistas, foros
3. **Contexto argentino:** Precios y disponibilidad local
4. **Historial completo:** Desde 2010 hasta 2026

### **Metodología:**
1. **Investigación paralela** con agente especializado
2. **Validación cruzada** de múltiples fuentes
3. **Priorización** de datos argentinos
4. **Documentación** de fuentes y metodología

---

## 💡 RECOMENDACIONES TEMPORALES

### **Mientras esperamos datos reales:**
1. **Usar la nueva interfaz** (`page-improved.tsx`) para testing
2. **Verificar funcionalidad** del filtro por trim level
3. **Testear comparaciones** con datos actuales
4. **Preparar integración** para cuando lleguen datos reales

### **Para el usuario:**
- La nueva interfaz está lista para cuando tengamos datos reales
- Podemos hacer deployment parcial para testing
- El agente detective está trabajando en datos precisos

---

**Estado actual:** 🟡 EN INVESTIGACIÓN  
**Siguiente paso:** ⏳ ESPERANDO DATOS DEL AGENTE DETECTIVE  
**Timeline estimado:** 15-30 minutos para investigación completa
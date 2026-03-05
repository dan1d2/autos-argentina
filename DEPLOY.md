# 🚀 Guía de Deployment - Autos Argentina

Esta guía explica cómo desplegar la aplicación "Autos Argentina" en Vercel.

## 📋 Prerrequisitos

1. **Cuenta de Vercel** (gratuita): [vercel.com/signup](https://vercel.com/signup)
2. **Cuenta de GitHub** (opcional, para CI/CD)
3. **Node.js 18+** instalado localmente (para desarrollo)

## 🛠️ Opción 1: Deploy desde GitHub (Recomendado)

### Paso 1: Crear repositorio en GitHub
```bash
# Inicializar git localmente
git init
git add .
git commit -m "Initial commit: Autos Argentina app"

# Crear repositorio en GitHub y conectar
git remote add origin https://github.com/tu-usuario/autos-argentina.git
git branch -M main
git push -u origin main
```

### Paso 2: Deploy en Vercel
1. Ir a [vercel.com/new](https://vercel.com/new)
2. Conectar tu cuenta de GitHub
3. Seleccionar el repositorio `autos-argentina`
4. Vercel detectará automáticamente que es una app Next.js
5. Click en **Deploy**

### Paso 3: Configurar variables de entorno (Opcional)
En el dashboard de Vercel, ir a:
```
Settings → Environment Variables
```

Agregar:
```
NEXT_PUBLIC_DEFAULT_BLUE_RATE=1250
NEXT_PUBLIC_DEFAULT_TAX_RATE=0.46
```

## 🖥️ Opción 2: Deploy desde CLI

### Paso 1: Instalar Vercel CLI
```bash
npm install -g vercel
```

### Paso 2: Login
```bash
vercel login
```

### Paso 3: Deploy
```bash
# Deploy de producción
vercel --prod

# O deploy de preview
vercel
```

## 🌐 Opción 3: Deploy manual desde Vercel Dashboard

1. Ir a [vercel.com/new](https://vercel.com/new)
2. Seleccionar **Import Git Repository**
3. O hacer drag & drop de la carpeta `autos-argentina`
4. Configurar:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

## 🔧 Configuración avanzada

### Dominio personalizado
1. En Vercel Dashboard: `Settings → Domains`
2. Agregar tu dominio (ej: `autos.tudominio.com`)
3. Configurar DNS según las instrucciones

### Variables de entorno por entorno
- **Production**: `NEXT_PUBLIC_DEFAULT_BLUE_RATE=1250`
- **Preview**: `NEXT_PUBLIC_DEFAULT_BLUE_RATE=1200` (para testing)
- **Development**: `NEXT_PUBLIC_DEFAULT_BLUE_RATE=1150`

### Webhooks para actualización de datos
```bash
# Ejemplo de webhook para actualizar dólar blue
curl -X POST https://api.tu-app.com/webhook/update-blue-rate \
  -H "Content-Type: application/json" \
  -d '{"rate": 1275}'
```

## 📊 Monitoreo y Analytics

### Vercel Analytics (Gratuito)
1. En Vercel Dashboard: `Analytics`
2. Activar Vercel Analytics
3. Ver métricas de:
   - Visitas
   - Performance
   - Errores
   - Core Web Vitals

### Google Analytics (Opcional)
1. Agregar en `app/layout.tsx`:
```tsx
<script async src="https://www.googletagmanager.com/gtag/js?id=G-TU-ID"></script>
```

## 🚨 Troubleshooting

### Error: "Module not found"
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: "Build failed"
1. Ver logs en Vercel Dashboard
2. Common issues:
   - TypeScript errors: `npm run type-check`
   - Memory issues: Aumentar `memory` en `vercel.json`
   - Timeout: Aumentar `maxDuration` en `vercel.json`

### Error: "Page not found"
1. Verificar rutas en `app/` directory
2. Asegurar que `next.config.js` está configurado correctamente

## 🔄 CI/CD Automático

### GitHub Actions (`.github/workflows/deploy.yml`)
```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📱 PWA (Progressive Web App)

Para convertir en PWA:

1. Instalar `next-pwa`:
```bash
npm install next-pwa
```

2. Configurar en `next.config.js`:
```javascript
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development'
})
```

## 🔒 Seguridad

### Headers de seguridad
En `next.config.js`:
```javascript
headers: async () => [
  {
    source: '/(.*)',
    headers: [
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
    ],
  },
]
```

### Rate Limiting
Considerar usar:
- Vercel's built-in rate limiting
- Upstash Redis para rate limiting avanzado

## 📈 Escalabilidad

### Planes de Vercel
- **Hobby**: Gratuito (para proyectos personales)
- **Pro**: $20/mes (para negocios)
- **Enterprise**: Contactar ventas

### Optimizaciones
1. **Image Optimization**: Next.js Image component
2. **Caching**: Configurar headers de cache
3. **CDN**: Vercel Edge Network incluido

## 🆘 Soporte

### Recursos
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [GitHub Issues](https://github.com/tu-usuario/autos-argentina/issues)

### Comunidad
- [Vercel Community](https://github.com/vercel/community)
- [Next.js Discord](https://nextjs.org/discord)

---

## ✅ Checklist pre-deploy

- [ ] `npm run build` ejecuta sin errores
- [ ] `npm run dev` funciona localmente
- [ ] Todas las rutas están accesibles
- [ ] Variables de entorno configuradas
- [ ] Dominio configurado (si aplica)
- [ ] Analytics configurado (opcional)
- [ ] Backups configurados (opcional)

---

**Nota**: Esta aplicación está optimizada para Vercel pero puede desplegarse en cualquier plataforma que soporte Next.js (Netlify, AWS Amplify, etc.).
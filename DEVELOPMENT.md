# Development Pipeline - NextIps

## 🚀 En Desarrollo Activo

### [DEV-001] Implementar Tips Aleatorios en Home
- **Prioridad**: Alta ⭐
- **Estimación**: 1 día
- **Branch**: `claude`
- **Status**: Ready to Start
- **Origen**: IDEAS_FUTURAS.md #1
- **Archivos involucrados**:
  - `src/components/Home.tsx`
  - `src/data/tips.json`
  - `src/utils/randomTips.ts` (crear)
- **Descripción técnica**:
  Reemplazar sección "Items destacados" con sistema de tips aleatorios que muestre 3-4 tips diferentes cada vez que se carga la página
- **Tareas específicas**:
  - [ ] Crear utility function `getRandomTips(count: number)`
  - [ ] Modificar Home.tsx para usar tips aleatorios
  - [ ] Implementar re-shuffling en cada visita
  - [ ] Testing responsive design y performance
  - [ ] Verificar carga correcta de datos JSON
- **Criterios de éxito**:
  - [ ] Función de selección aleatoria implementada
  - [ ] Tips se muestran correctamente en home
  - [ ] Performance mantenida (sin impacto en loading)
  - [ ] Responsive design conservado
  - [ ] Tips diferentes en cada refresh

## ⏳ Sprint Backlog (Próximas 2 semanas)

### [DEV-002] ItemList Component Especializado
- **Prioridad**: Media
- **Estimación**: 1.5 días
- **Status**: Backlog
- **Origen**: IDEAS_FUTURAS.md #2
- **Archivos involucrados**:
  - `src/components/ItemList.tsx`
  - `src/components/categories/RopaCard.tsx`
  - `src/components/categories/BarberCard.tsx`
  - `src/components/categories/ServiceCard.tsx`
- **Descripción técnica**:
  Implementar mapping por categoría en ItemList en lugar de usar TipCard genérico
- **Tareas específicas**:
  - [ ] Analizar ItemList.tsx actual
  - [ ] Crear switch/mapping por categoría
  - [ ] Implementar: tips → TipCard, ropa-nieve → RopaCard, peluqueria → BarberCard/ServiceCard
  - [ ] Testing en todas las categorías
  - [ ] Verificar props consistency

### [DEV-003] Verificación de Assets de Imágenes
- **Prioridad**: Media
- **Estimación**: 0.5 días
- **Status**: Backlog
- **Origen**: IDEAS_FUTURAS.md #6
- **Archivos involucrados**:
  - `/public/images/` (audit completo)
  - Scripts de verificación (crear)
- **Descripción técnica**:
  Verificar que todas las rutas de imágenes existen y optimizar
- **Tareas específicas**:
  - [ ] Audit de /images/autos/, /images/ropa-nieve/, etc.
  - [ ] Script para detectar broken images
  - [ ] Optimización de tamaños (WebP conversion)
  - [ ] Documentar assets faltantes

### [DEV-004] Loading States Mejorados
- **Prioridad**: Baja
- **Estimación**: 1 día
- **Status**: Backlog
- **Origen**: IDEAS_FUTURAS.md #3
- **Descripción técnica**:
  Implementar skeleton loaders en lugar de spinners genéricos
- **Tareas específicas**:
  - [ ] Diseñar skeleton components
  - [ ] Implementar en CategoryPage y ItemDetail
  - [ ] Progressive loading para imágenes
  - [ ] Testing en conexiones lentas

### [DEV-005] SEO y Meta Tags por Categoría
- **Prioridad**: Media
- **Estimación**: 1 día
- **Status**: Backlog
- **Origen**: IDEAS_FUTURAS.md #11
- **Archivos involucrados**:
  - `src/utils/seo.ts` (crear)
  - `src/components/CategoryPage.tsx`
  - `public/index.html`
- **Tareas específicas**:
  - [ ] Meta tags específicos por categoría
  - [ ] Open Graph tags
  - [ ] Structured data implementation
  - [ ] Testing con herramientas SEO

## 🔄 En Testing/Review

*(Vacío por ahora)*

## ✅ Completadas (Últimas 5)

### [DEV-000] FASES 5, 6 & 7 - Performance + Hotfixes
- **Completado**: 2025-09-17
- **Resultado**: 93% reducción bundle size + ItemDetail fix
- **Documentado en**: CLAUDE_PROGRESS_LOG.md

---

## 📋 Template para Context Claude Code

```markdown
🔄 HANDOFF - NextIps Project

Estado: Revisar DEVELOPMENT.md, CLAUDE_PROGRESS_LOG.md
Rama: claude | Deploy: www.nextips.com.ar
Stack: React + Vite + TypeScript + JSON

Tarea Activa: [DEV-XXX del archivo DEVELOPMENT.md]

Verificación: npm run dev && git status
```

---

**Última actualización**: 2025-09-22
**Items en desarrollo**: 1 | **Items en backlog**: 3
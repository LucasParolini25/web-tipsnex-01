# Development Pipeline - NextIps

## 🚀 En Desarrollo Activo

### [DEV-005] Services Grid Component - Rediseño Peluquería
- **Prioridad**: Alta ⭐⭐
- **Estimación**: 1 día
- **Branch**: `claude`
- **Status**: Ready to Start
- **Origen**: Brainstorming Session - Rediseño Sección Peluquería
- **Archivos involucrados**:
  - `src/pages/CategoryPage.tsx` (modificar sección peluquería)
  - `src/components/categories/ServicesGrid.tsx` (crear)
  - `src/components/categories/ServiceCard.tsx` (actualizar)
- **Descripción técnica**:
  Crear grid de 3 servicios principales con cards especializados
- **Servicios a implementar**:
  - **CORTE**: "Clásico o moderno. Marcamos tendencia combinando máquinas y tijeras."
  - **BARBA**: "Afeitada tradicional o recorte de barba. Contamos con el servicio de toalla caliente."
  - **NIÑOS**: "El mini BACAN sabe lo que quiere, por eso atendemos sus antojos."
- **Tareas específicas**:
  - [ ] Crear ServicesGrid component responsive
  - [ ] Actualizar ServiceCard con nuevos textos
  - [ ] Implementar grid 1→2→3 columnas según breakpoint
  - [ ] Integrar en CategoryPage para peluquería
  - [ ] Testing responsive y colores NextIps
- **Criterios de éxito**:
  - [ ] Grid responsive funcionando
  - [ ] 3 servicios con textos específicos
  - [ ] Colores NextIps aplicados
  - [ ] Integration smooth en CategoryPage

### [DEV-006] Tendencias Gallery con Lightbox
- **Prioridad**: Alta ⭐
- **Estimación**: 1.5 días
- **Branch**: `claude`
- **Status**: Backlog
- **Origen**: Brainstorming Session - Rediseño Sección Peluquería
- **Archivos involucrados**:
  - `src/components/categories/TendenciasGallery.tsx` (crear)
  - `src/components/ui/Lightbox.tsx` (crear)
  - `/public/images/peluqueria/tendencias/` (crear directorio)
- **Descripción técnica**:
  Galería responsive de trabajos realizados con lightbox modal
- **Tareas específicas**:
  - [ ] Crear TendenciasGallery component
  - [ ] Implementar Lightbox modal component
  - [ ] Grid responsive para 4+ fotos
  - [ ] Navegación entre fotos (prev/next)
  - [ ] Añadir fotos de trabajos realizados
- **Criterios de éxito**:
  - [ ] Galería responsive funcionando
  - [ ] Lightbox con navegación smooth
  - [ ] Mínimo 4 fotos de calidad
  - [ ] Performance optimizada

### [DEV-007] Appointment Form Component
- **Prioridad**: Alta ⭐
- **Estimación**: 1 día
- **Branch**: `claude`
- **Status**: Backlog
- **Origen**: Brainstorming Session - Rediseño Sección Peluquería
- **Archivos involucrados**:
  - `src/components/categories/AppointmentForm.tsx` (crear)
  - `src/utils/whatsappMessage.ts` (crear)
- **Descripción técnica**:
  Formulario de citas que genera mensaje WhatsApp estructurado
- **Campos del formulario**:
  - Nombre (requerido)
  - Teléfono (requerido)
  - Servicio (dropdown: Corte, Barba, Niños, Corte+Barba)
  - Fecha preferida (requerido)
  - Horario (dropdown: Mañana/Tarde/Sin preferencia)
  - Comentarios (opcional)
- **Tareas específicas**:
  - [ ] Crear AppointmentForm con validaciones
  - [ ] Implementar dropdowns con opciones específicas
  - [ ] Crear utility para generar mensaje WhatsApp
  - [ ] Testing de validaciones y UX
- **Criterios de éxito**:
  - [ ] Formulario con validaciones completas
  - [ ] Mensaje WhatsApp estructurado generado
  - [ ] UX smooth y responsive
  - [ ] Integración con número WhatsApp existente

### [DEV-008] WhatsApp Appointment Message Generator
- **Prioridad**: Alta ⭐
- **Estimación**: 0.5 días
- **Branch**: `claude`
- **Status**: Backlog
- **Origen**: Brainstorming Session - Rediseño Sección Peluquería
- **Archivos involucrados**:
  - `src/utils/appointmentMessage.ts` (crear)
- **Descripción técnica**:
  Utility para generar mensajes WhatsApp estructurados con datos del formulario
- **Template mensaje**:
  ```
  🏡 *NEXTIPS - Solicitud de Cita*

  👤 *Cliente:* [Nombre]
  📞 *Teléfono:* [Teléfono]
  ✂️ *Servicio:* [Servicio seleccionado]
  📅 *Fecha preferida:* [Fecha]
  🕒 *Horario:* [Mañana/Tarde/Sin preferencia]
  💬 *Comentarios:* [Comentarios o "Sin comentarios"]

  ¡Esperamos tu confirmación! 🤘
  ```
- **Tareas específicas**:
  - [ ] Crear template de mensaje estructurado
  - [ ] Función de formateo de datos
  - [ ] URL encode para WhatsApp
  - [ ] Testing con diferentes combinaciones
- **Criterios de éxito**:
  - [ ] Mensaje bien estructurado y legible
  - [ ] Branding NextIps incluido
  - [ ] URL encoding correcto
  - [ ] Todos los campos incluidos

## ⏳ Sprint Backlog (Próximas 2 semanas)

### [DEV-001] Implementar Tips Aleatorios en Home ✅
- **Prioridad**: Media
- **Estimación**: 1 día
- **Branch**: `claude`
- **Status**: ✅ COMPLETADO
- **Origen**: IDEAS_FUTURAS.md #1
- **Resultado**: Tips aleatorios implementados con éxito en Home
- **Archivos creados/modificados**:
  - `src/utils/randomTips.ts` ✅
  - `src/pages/Index.tsx` ✅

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

### [DEV-001] Tips Aleatorios en Home
- **Completado**: 2025-09-24
- **Resultado**: Sistema de tips aleatorios funcionando en Home
- **Archivos**: `src/utils/randomTips.ts`, `src/pages/Index.tsx`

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

**Última actualización**: 2025-09-24
**Items en desarrollo**: 4 | **Items en backlog**: 4

## 🎯 **FEATURE SPOTLIGHT: Rediseño Sección Peluquería**

**Complejidad total**: Media (3-4 días)
**Objetivo**: Sección completa con servicios, galería y formulario de citas
**Valor de negocio**: Alto - Conversión directa a citas WhatsApp

### Stack Técnico Requerido:
- **Components**: ServicesGrid, TendenciasGallery, AppointmentForm, Lightbox
- **Utilities**: appointmentMessage, whatsappMessage
- **Assets**: Directorio `/images/peluqueria/tendencias/`
- **Integration**: CategoryPage, colores NextIps
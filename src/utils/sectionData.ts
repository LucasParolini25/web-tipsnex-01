export interface SectionData {
  image?: string;
  title: string;
  description: string;
}

export const SECTION_DATA: Record<string, SectionData> = {
  'tips': {
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    title: "Tips y Recomendaciones",
    description: "Consejos, excursiones recomendadas y alojamientos para tu viaje perfecto"
  },
  'alquiler-autos': {
    image: "https://plus.unsplash.com/premium_photo-1671737775599-b3d46ecaf78b?q=80&w=1933&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Alquiler de Autos",
    description: "Alquila un auto para explorar Bariloche a tu ritmo"
  },
  'ropa-nieve': {
    image: "https://images.unsplash.com/photo-1551524164-6cf3f7b4d58a",
    title: "Ropa de Nieve",
    description: "Venta y alquiler de ropa especializada para deportes de nieve"
  },
  'peluqueria': {
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033",
    title: "Peluquería",
    description: "Servicios profesionales de barbería y estilismo masculino"
  }
}; 
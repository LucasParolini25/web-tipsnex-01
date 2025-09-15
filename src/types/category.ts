// NUEVA ESTRUCTURA UNIFICADA PARA TODAS LAS CATEGORÍAS
export interface UnifiedItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'tips' | 'alquiler-autos' | 'ropa-nieve' | 'peluqueria';
  subcategory: string;

  // CONTENIDO FLEXIBLE
  content: {
    fullDescription?: string;
    details?: string[];
    features?: string[];
    includes?: string[];
    notIncludes?: string[];
    amenities?: string[]; // Para hospedajes migrados
  };

  // INFORMACIÓN COMERCIAL
  pricing?: {
    price?: string;
    promo?: string;
    currency?: string;
    futureDiscountAvailable?: boolean;
  };

  // UBICACIÓN Y CONTACTO
  location?: {
    address?: string;
    coordinates?: { lat: number; lng: number };
    isMainLocation?: boolean;
  };

  // CONTACTO Y RESERVAS
  contact?: {
    whatsapp?: string;
    phone?: string;
    email?: string;
    bookingType?: 'whatsapp' | 'calendar' | 'external';
    bookingUrl?: string;
  };

  // MEDIA
  gallery?: string[];

  // METADATOS
  tags?: string[];
  featured?: boolean;
  available?: boolean;

  // ESPECÍFICOS POR CATEGORÍA (OPCIONALES)
  categorySpecific?: {
    // TIPS
    relevancia?: 'esencial' | 'recomendado' | 'opcional';
    duration?: string;
    difficulty?: 'Fácil' | 'Moderado' | 'Difícil';
    excursionType?: 'TERRESTRE' | 'LACUSTRE';
    meetingPoint?: string;
    originalCategory?: 'excursion' | 'hospedaje'; // Para identificar origen

    // ALQUILER DE AUTOS
    vehicleType?: 'sedán' | 'hatchback';
    transmission?: 'manual' | 'automática';
    fuelType?: 'nafta';
    capacity?: number;
    trunkCapacity?: string;

    // ROPA DE NIEVE
    productType?: 'venta' | 'alquiler' | 'ambos';
    sizes?: string[];
    brand?: string;
    itemType?: 'campera' | 'pantalon' | 'guantes' | 'antiparras' | 'casco' | 'botas' | 'combo' | 'accesorios';

    // PELUQUERÍA
    serviceType?: 'corte-hombre' | 'barbero-perfil';
    appointmentRequired?: boolean;
    barberName?: string;
    experience?: string;
    specialties?: string[];
    workingHours?: string;
  };
}

// TIPOS DE CATEGORÍAS ACTUALIZADOS
export type CategoryType = 'tips' | 'alquiler-autos' | 'ropa-nieve' | 'peluqueria';

// MANTENER RETROCOMPATIBILIDAD TEMPORAL
export interface Item extends UnifiedItem {
  // Alias para mantener compatibilidad mientras migramos
  fullDescription: string;
  category: string;
  price?: string;
  features?: string[];
  location?: string;
  amenities?: string[];
  duration?: string;
  meetingPoint?: string;
  excursionType?: 'TERRESTRE' | 'LACUSTRE';
  recommendations?: string[];
  includes?: string[];
  notIncludes?: string[];
  details?: string[];
  whatsappLink?: string;
} 
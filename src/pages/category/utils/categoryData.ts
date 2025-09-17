import { Item, CategoryType, UnifiedItem } from '@/types/category';
import autosData from '@/data/autos.json';
import tipsData from '@/data/tips.json';
import ropaNieveData from '@/data/ropa-nieve.json';
import peluqueriaData from '@/data/peluqueria.json';

// Interfaces para datos JSON
interface AutoJSON {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  subcategory: string;
  content?: {
    fullDescription?: string;
    features?: string[];
  };
  pricing?: { price?: string };
  location?: { address?: string };
  contact?: { whatsapp?: string };
  gallery?: string[];
}

interface AutosData {
  autos: AutoJSON[];
}

// Función para mapear autos (NUEVA ESTRUCTURA)
const mapAutos = (data: AutosData): Item[] => {
  return data.autos.map((item: AutoJSON) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    image: item.image,
    fullDescription: item.content?.fullDescription || '',
    gallery: item.gallery || [],
    category: item.category,
    subcategory: item.subcategory,
    price: item.pricing?.price || 'A consultar',
    features: item.content?.features || [],
    location: item.location?.address || '',
    whatsappLink: item.contact?.whatsapp ? `https://wa.me/${item.contact.whatsapp.replace(/\D/g, '')}` : undefined
  }));
};

// Interfaces para ropa de nieve
interface RopaJSON {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  subcategory: string;
  content?: {
    fullDescription?: string;
    details?: string[];
  };
  pricing?: {
    sale?: string;
    rental?: string;
  };
  gallery?: string[];
  contact?: { whatsapp?: string };
}

interface RopaData {
  ropaNieve: RopaJSON[];
}

// Función para mapear ropa de nieve
const mapRopaNieve = (data: RopaData): Item[] => {
  return data.ropaNieve.map((item: RopaJSON) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    image: item.image,
    fullDescription: item.content?.fullDescription || '',
    gallery: item.gallery || [],
    category: item.category,
    subcategory: item.subcategory,
    price: item.pricing?.price || 'A consultar',
    features: item.content?.features || [],
    location: item.location?.address || '',
    whatsappLink: item.contact?.whatsapp ? `https://wa.me/${item.contact.whatsapp.replace(/\D/g, '')}` : undefined
  }));
};

// Interfaces para peluquería
interface PeluqueriaJSON {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  subcategory: string;
  content?: {
    fullDescription?: string;
    features?: string[];
  };
  pricing?: { price?: string };
  location?: { address?: string };
  contact?: { whatsapp?: string };
  gallery?: string[];
}

interface PeluqueriaData {
  peluqueria: PeluqueriaJSON[];
}

// Función para mapear peluquería
const mapPeluqueria = (data: PeluqueriaData): Item[] => {
  return data.peluqueria.map((item: PeluqueriaJSON) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    image: item.image,
    fullDescription: item.content?.fullDescription || '',
    gallery: item.gallery || [],
    category: item.category,
    subcategory: item.subcategory,
    price: item.pricing?.price || 'Consultar',
    features: item.content?.features || [],
    location: item.location?.address || '',
    whatsappLink: item.contact?.whatsapp ? `https://wa.me/${item.contact.whatsapp.replace(/\D/g, '')}` : undefined
  }));
};

// Interfaces para tips
interface TipJSON {
  id: string;
  titulo: string;
  descripcion: string;
  image?: string;
  categoria: string;
  relevancia?: string;
  ubicacion?: string;
  recommendations?: string[];
  whatsappLink?: string;
}

interface TipsData {
  tips: TipJSON[];
}

// Función para mapear tips
const mapTips = (data: TipsData): Item[] => {
  return data.tips.map((item: TipJSON) => ({
    id: item.id,
    title: item.titulo,
    description: item.descripcion,
    image: item.image || '',
    fullDescription: item.descripcion || '',
    details: item.detalles || [],
    gallery: [],
    category: item.categoria,
    subcategory: item.subcategoria,
    whatsappLink: item.contacto ? `https://wa.me/${item.contacto.replace(/\D/g, '')}` : undefined
  }));
};

// DATOS ACTUALIZADOS CON NUEVAS CATEGORÍAS Y MIGRACIONES COMPLETAS
export const TIPS_DATA: Record<CategoryType, Item[]> = {
  'alquiler-autos': mapAutos(autosData),
  'ropa-nieve': mapRopaNieve(ropaNieveData),
  'peluqueria': mapPeluqueria(peluqueriaData),
  'tips': mapTips(tipsData) // Ahora incluye excursiones y hospedajes migrados
};

export const getItemsByCategory = (categoryId: CategoryType): Item[] => {
  switch (categoryId) {
    case 'alquiler-autos':
      return mapAutos(autosData);
    case 'ropa-nieve':
      return mapRopaNieve(ropaNieveData);
    case 'peluqueria':
      return mapPeluqueria(peluqueriaData);
    case 'tips':
      return mapTips(tipsData); // Incluye todas las migraciones
    default:
      return [];
  }
};

export const CATEGORY_TITLES: Record<CategoryType, string> = {
  'tips': 'Tips y Recomendaciones',
  'alquiler-autos': 'Alquiler de Autos',
  'ropa-nieve': 'Ropa de Nieve',
  'peluqueria': 'Peluquería'
};

export const CATEGORY_DESCRIPTIONS: Record<CategoryType, string> = {
  'tips': 'Consejos, excursiones recomendadas y alojamientos para tu viaje perfecto',
  'alquiler-autos': 'Alquila un auto para explorar Bariloche a tu ritmo',
  'ropa-nieve': 'Venta y alquiler de ropa especializada para deportes de nieve',
  'peluqueria': 'Servicios profesionales de barbería y estilismo masculino'
};

export const CATEGORY_IMAGES: Record<CategoryType, string> = {
  'tips': '/images/categories/tips.jpg',
  'alquiler-autos': '/images/categories/autos.jpg',
  'ropa-nieve': 'https://images.unsplash.com/photo-1551524164-6cf3f7b4d58a',
  'peluqueria': 'https://images.unsplash.com/photo-1621605815971-fbc98d665033'
};

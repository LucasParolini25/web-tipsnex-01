import { getCategoryData } from '../pages/category/utils/categoryData';

export interface RandomTip {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

/**
 * Selecciona tips aleatorios de la categoría de tips
 * @param count Número de tips a retornar (por defecto 4)
 * @returns Array de tips aleatorios
 */
export const getRandomTips = async (count: number = 4): Promise<RandomTip[]> => {
  try {
    const tipsData = await getCategoryData('tips');

    if (tipsData.length === 0) {
      return [];
    }

    // Si tenemos menos tips que los solicitados, retornamos todos
    if (tipsData.length <= count) {
      return tipsData.map(tip => ({
        id: tip.id,
        title: tip.title,
        description: tip.description,
        image: tip.image,
        category: 'tips'
      }));
    }

    // Seleccionar aleatoriamente sin repetir
    const shuffled = [...tipsData].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);

    return selected.map(tip => ({
      id: tip.id,
      title: tip.title,
      description: tip.description,
      image: tip.image,
      category: 'tips'
    }));
  } catch (error) {
    console.error('Error loading random tips:', error);
    return [];
  }
};

/**
 * Mezcla array usando algoritmo Fisher-Yates
 * @param array Array a mezclar
 * @returns Array mezclado
 */
export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
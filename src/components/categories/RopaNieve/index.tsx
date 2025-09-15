import { useEffect, useState } from 'react';
import { CategoryLayout } from '../../shared/CategoryLayout';
import { RopaCard } from './RopaCard';
import { Item } from '../../../types/category';

export const RopaNieve = () => {
  const [ropaNieve, setRopaNieve] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRopaNieve = async () => {
      try {
        const response = await fetch('/src/data/ropa-nieve.json');
        const data = await response.json();
        setRopaNieve(data.ropaNieve);
      } catch (error) {
        console.error('Error cargando ropa de nieve:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRopaNieve();
  }, []);

  const handleWhatsAppClick = (link: string) => {
    window.open(link, '_blank');
  };

  if (loading) {
    return <div className="text-center py-8">Cargando productos...</div>;
  }

  return (
    <CategoryLayout
      type="ropa-nieve"
      title="Ropa de Nieve"
      description="Venta y alquiler de ropa especializada para deportes de nieve"
    >
      {ropaNieve.map((item) => (
        <RopaCard
          key={item.id}
          {...item}
          onWhatsAppClick={() => item.whatsappLink && handleWhatsAppClick(item.whatsappLink)}
        />
      ))}
    </CategoryLayout>
  );
};
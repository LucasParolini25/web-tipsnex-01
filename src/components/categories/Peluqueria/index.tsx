import { useEffect, useState } from 'react';
import { CategoryLayout } from '../../shared/CategoryLayout';
import { BarberCard } from './BarberCard';
import { ServiceCard } from './ServiceCard';
import { Item } from '../../../types/category';

export const Peluqueria = () => {
  const [peluqueria, setPeluqueria] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPeluqueria = async () => {
      try {
        const response = await fetch('/src/data/peluqueria.json');
        const data = await response.json();
        setPeluqueria(data.peluqueria);
      } catch (error) {
        console.error('Error cargando peluquería:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPeluqueria();
  }, []);

  const handleWhatsAppClick = (link: string) => {
    window.open(link, '_blank');
  };

  if (loading) {
    return <div className="text-center py-8">Cargando servicios...</div>;
  }

  // Separar barberos y servicios
  const barberos = peluqueria.filter(item => item.subcategory === 'Nuestro Equipo');
  const servicios = peluqueria.filter(item => item.subcategory === 'Servicios');

  return (
    <CategoryLayout
      type="peluqueria"
      title="Peluquería"
      description="Servicios profesionales de barbería y estilismo masculino"
    >
      {/* Sección de Barberos */}
      {barberos.length > 0 && (
        <div className="col-span-full mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            👨‍🦲 Nuestro Equipo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {barberos.map((barbero) => (
              <BarberCard
                key={barbero.id}
                {...barbero}
                onWhatsAppClick={() => barbero.whatsappLink && handleWhatsAppClick(barbero.whatsappLink)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Sección de Servicios */}
      {servicios.length > 0 && (
        <div className="col-span-full">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            ✂️ Nuestros Servicios
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicios.map((servicio) => (
              <ServiceCard
                key={servicio.id}
                {...servicio}
                onWhatsAppClick={() => servicio.whatsappLink && handleWhatsAppClick(servicio.whatsappLink)}
              />
            ))}
          </div>
        </div>
      )}
    </CategoryLayout>
  );
};
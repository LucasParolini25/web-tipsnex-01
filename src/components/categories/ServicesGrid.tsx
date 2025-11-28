import React from 'react';
import { ServiceCard } from './Peluqueria/ServiceCard';
import { Scissors, Star, Baby } from 'lucide-react';

// Datos de servicios estáticos para la sección peluquería
const SERVICES_DATA = [
  {
    id: 'service-corte',
    title: 'CORTE',
    description: 'Clásico o moderno. Marcamos tendencia combinando máquinas y tijeras.',
    image: '/images/peluqueria/corte-servicio.webp',
    price: '$8.000',
    location: 'Centro de Bariloche',
    features: ['Lavado incluido', 'Peinado', 'Asesoramiento de estilo'],
    whatsappLink: 'https://wa.me/5492944674325?text=Hola! Me interesa el servicio de CORTE en su barbería.',
    icon: Scissors,
    category: 'peluqueria' as const,
    subcategory: 'servicios'
  },
  {
    id: 'service-barba',
    title: 'BARBA',
    description: 'Afeitada tradicional o recorte de barba. Contamos con el servicio de toalla caliente.',
    image: '/images/peluqueria/barba-servicio.webp',
    price: '$6.000',
    location: 'Centro de Bariloche',
    features: ['Toalla caliente', 'Recorte profesional', 'Aceites especiales'],
    whatsappLink: 'https://wa.me/5492944674325?text=Hola! Me interesa el servicio de BARBA en su barbería.',
    icon: Star,
    category: 'peluqueria' as const,
    subcategory: 'servicios'
  },
  {
    id: 'service-ninos',
    title: 'NIÑOS',
    description: 'El mini BACAN sabe lo que quiere, por eso atendemos sus antojos.',
    image: '/images/peluqueria/ninos-servicio.webp',
    price: '$7.000',
    location: 'Centro de Bariloche',
    features: ['Ambiente divertido', 'Paciencia total', 'Dulces incluidos'],
    whatsappLink: 'https://wa.me/5492944674325?text=Hola! Me interesa el servicio para NIÑOS en su barbería.',
    icon: Baby,
    category: 'peluqueria' as const,
    subcategory: 'servicios'
  }
];

interface ServicesGridProps {
  className?: string;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ className = '' }) => {
  return (
    <section className={`py-12 ${className}`}>
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">
          Nuestros <span className="text-nextips-yellow">Servicios</span>
        </h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {SERVICES_DATA.map((service, index) => {
          const IconComponent = service.icon;

          return (
            <div
              key={service.id}
              className="group animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Service Card con icono integrado */}
              <ServiceCard
                id={service.id}
                title={service.title}
                description={service.description}
                image={service.image}
                price={service.price}
                location={service.location}
                features={service.features}
                whatsappLink={service.whatsappLink}
                category={service.category}
                subcategory={service.subcategory}
                icon={IconComponent}
              />
            </div>
          );
        })}
      </div>

    </section>
  );
};
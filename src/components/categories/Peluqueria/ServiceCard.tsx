import { Item } from '../../../types/category';
import { CardBase } from '../../shared/CardBase';
import { Badge } from '../../ui/badge';
import { MapPin, Clock, Sparkles, LucideIcon } from 'lucide-react';

interface ServiceCardProps extends Item {
  onWhatsAppClick?: () => void;
  icon?: LucideIcon;
}

export const ServiceCard = ({
  id,
  title,
  description,
  image,
  price,
  location,
  features,
  whatsappLink,
  onWhatsAppClick,
  icon: IconComponent
}: ServiceCardProps) => {
  return (
    <div className="bg-blue-50 border border-gray-100 rounded-xl shadow-lg overflow-hidden hover:shadow-xl hover:bg-gray-100 transition-all duration-300">
      {/* Header con icono y título centrado */}
      <div className="p-6 text-center">
        {IconComponent && (
          <div className="inline-flex items-center justify-center w-16 h-16 bg-nextips-aqua/10 rounded-full mb-4">
            <IconComponent className="w-8 h-8 text-nextips-aqua" />
          </div>
        )}
        <h3 className="text-xl font-bold text-nextips-dark mb-2">
          {title}
        </h3>
        <p className="text-gray-600 text-sm">
          {description}
        </p>
      </div>

      {/* Contenido */}
      <div className="px-6 pb-6 space-y-4">
        {/* Solo la promoción */}
        <div className="text-center">
          <Badge variant="outline" className="bg-nextips-yellow/20 text-nextips-dark border-nextips-yellow">
            20% OFF Online
          </Badge>
        </div>

        {location && (
          <div className="flex items-center justify-center space-x-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{location}</span>
          </div>
        )}

        <div className="flex items-center justify-center pt-2 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            <span>Servicio Premium</span>
          </div>
        </div>

        {/* Botón WhatsApp */}
        {whatsappLink && (
          <div className="pt-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-nextips-aqua hover:bg-nextips-aqua/90 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 block text-center"
            >
              Reservar Turno
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
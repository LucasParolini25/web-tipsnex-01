import { Item } from '../../../types/category';
import { CardBase } from '../../shared/CardBase';
import { Badge } from '../../ui/badge';
import { MapPin, Clock, Star, Scissors } from 'lucide-react';

interface BarberCardProps extends Item {
  onWhatsAppClick?: () => void;
}

export const BarberCard = ({
  id,
  title,
  description,
  image,
  location,
  features,
  whatsappLink,
  onWhatsAppClick
}: BarberCardProps) => {
  return (
    <CardBase
      id={id}
      title={title}
      description={description}
      image={image}
      whatsappLink={whatsappLink}
      onWhatsAppClick={onWhatsAppClick}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Experiencia:</span>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-nextips-yellow fill-current" />
            <span className="text-sm text-gray-600 font-semibold">Profesional</span>
          </div>
        </div>

        {location && (
          <div className="flex items-start space-x-2">
            <MapPin className="h-4 w-4 text-gray-500 mt-1" />
            <span className="text-sm text-gray-600 flex-1">{location}</span>
          </div>
        )}

        <div className="pt-2">
          <span className="text-sm font-medium block mb-2">Especialidades:</span>
          <div className="flex flex-wrap gap-1">
            {features?.slice(0, 4).map((feature, index) => (
              <Badge key={index} variant="secondary" className="text-xs bg-nextips-aqua/20 text-nextips-aqua border-nextips-aqua">
                {feature}
              </Badge>
            ))}
            {features && features.length > 4 && (
              <Badge variant="secondary" className="text-xs">
                +{features.length - 4} más
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Scissors className="h-3 w-3" />
            <span>Barbería Profesional</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Cita Previa</span>
          </div>
        </div>
      </div>
    </CardBase>
  );
};
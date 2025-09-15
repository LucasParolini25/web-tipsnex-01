import { Item } from '../../../types/category';
import { CardBase } from '../../shared/CardBase';
import { Badge } from '../../ui/badge';
import { MapPin, ShoppingCart, Heart } from 'lucide-react';

interface RopaCardProps extends Item {
  onWhatsAppClick?: () => void;
}

export const RopaCard = ({
  id,
  title,
  description,
  image,
  price,
  subcategory,
  location,
  features,
  whatsappLink,
  onWhatsAppClick
}: RopaCardProps) => {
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
          <span className="text-sm font-medium">Precio:</span>
          <span className="text-sm text-gray-600 font-semibold">{price}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Categoría:</span>
          <Badge variant="outline" className="bg-nextips-aqua/10 text-nextips-aqua border-nextips-aqua">
            {subcategory}
          </Badge>
        </div>

        {location && (
          <div className="flex items-start space-x-2">
            <MapPin className="h-4 w-4 text-gray-500 mt-1" />
            <span className="text-sm text-gray-600 flex-1">{location}</span>
          </div>
        )}

        <div className="pt-2">
          <span className="text-sm font-medium block mb-2">Características:</span>
          <div className="flex flex-wrap gap-1">
            {features?.slice(0, 3).map((feature, index) => (
              <Badge key={index} variant="secondary" className="text-xs bg-nextips-yellow/20 text-nextips-dark">
                {feature}
              </Badge>
            ))}
            {features && features.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{features.length - 3} más
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <ShoppingCart className="h-3 w-3" />
            <span>Venta y Alquiler</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="h-3 w-3" />
            <span>Calidad Premium</span>
          </div>
        </div>
      </div>
    </CardBase>
  );
};
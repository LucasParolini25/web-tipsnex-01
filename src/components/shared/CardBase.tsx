import { BaseCategory } from '../../types/category';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CardBaseProps extends BaseCategory {
  children?: React.ReactNode;
  onWhatsAppClick?: () => void;
}

export const CardBase = ({
  id,
  title,
  description,
  image,
  whatsappLink,
  children,
  onWhatsAppClick
}: CardBaseProps) => {
  return (
    <Card className="w-full max-w-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 w-full">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Link
          to={`/item/${id}`}
          className="inline-flex items-center justify-center w-full text-sm font-medium text-nextips-aqua hover:text-nextips-yellow transition-colors duration-300 border border-nextips-aqua hover:border-nextips-yellow rounded-md py-2 px-4"
        >
          Ver Detalles
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
        {whatsappLink && (
          <Button
            onClick={onWhatsAppClick}
            className="w-full"
            variant="default"
          >
            Contactar por WhatsApp
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}; 
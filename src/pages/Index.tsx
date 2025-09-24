import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import CategorySection from '@/components/home/CategorySection';
import { ChevronRight } from 'lucide-react';
import ItemCard from '@/components/ui/ItemCard';
import { getRandomTips, RandomTip } from '@/utils/randomTips';

const Index = () => {
  const [randomTips, setRandomTips] = useState<RandomTip[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Cargar tips aleatorios
    const loadRandomTips = async () => {
      setIsLoading(true);
      try {
        const tips = await getRandomTips(4);
        setRandomTips(tips);
      } catch (error) {
        console.error('Error loading random tips:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadRandomTips();
  }, []);

  return (
    <div className="min-h-screen bg-nextips-dark text-white">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Categorías */}
      <CategorySection />
      
      {/* Tips Aleatorios */}
      <div className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Tips para tu <span className="text-nextips-yellow">Viaje</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Descubre consejos únicos para disfrutar al máximo Bariloche. ¡Actualiza para ver más!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-16">
          {isLoading ? (
            // Loading skeleton
            Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="bg-nextips-dark/50 rounded-xl p-6 animate-pulse"
              >
                <div className="bg-gray-700 h-48 rounded-lg mb-4"></div>
                <div className="bg-gray-700 h-6 rounded mb-2"></div>
                <div className="bg-gray-700 h-4 rounded mb-1"></div>
                <div className="bg-gray-700 h-4 rounded w-3/4"></div>
              </div>
            ))
          ) : randomTips.length > 0 ? (
            randomTips.map((tip, index) => (
              <ItemCard
                key={tip.id}
                id={tip.id}
                title={tip.title}
                description={tip.description}
                image={tip.image}
                category={tip.category}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              />
            ))
          ) : (
            // Fallback cuando no hay tips
            <div className="col-span-full text-center text-gray-400">
              <p>No hay tips disponibles en este momento.</p>
            </div>
          )}
        </div>
      </div>
      
      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1501854140801-50d01698950b" 
            alt="Paisaje de Bariloche" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-nextips-dark/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="page-container relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ¿Listo para vivir la experiencia <span className="text-nextips-aqua">Bariloche</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Contacta con nosotros y planifica tu viaje perfecto con ayuda de expertos locales.
          </p>
          <a 
            href="/contacto" 
            className="inline-flex items-center bg-nextips-yellow hover:bg-yellow-400 text-nextips-dark font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Contáctanos
            <ChevronRight className="ml-1 h-5 w-5" />
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;

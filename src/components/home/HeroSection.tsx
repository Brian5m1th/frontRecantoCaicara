import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MapPin, Waves, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2070&q=80')`,
        }}
      />
      
      {/* Overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark mb-8 animate-fade-in">
          <Star className="h-4 w-4 text-golden fill-golden" />
          <span className="text-sm font-medium">{t('hero.badge')}</span>
        </div>

        {/* Title */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {t('hero.title')}
        </h1>
        
        <p className="text-xl md:text-2xl opacity-90 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {t('hero.subtitle')}
        </p>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-6 mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-5 w-5 text-primary" />
            <span>{t('hero.location')}</span>
          </div>
          <div className="w-px h-6 bg-primary-foreground/30 hidden sm:block" />
          <div className="flex items-center gap-2 text-sm">
            <Waves className="h-5 w-5 text-primary" />
            <span>{t('hero.pool')}</span>
          </div>
        </div>

        {/* Discount Badge */}
        <div className="inline-flex items-center gap-2 text-golden font-semibold mb-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <span className="text-2xl">💰</span>
          <span>{t('hero.discount')}</span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <Link to="/reservation">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              {t('hero.checkAvailability')}
            </Button>
          </Link>
          <Link to="/rooms">
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-lg"
            >
              {t('hero.viewRooms')}
            </Button>
          </Link>
        </div>

        {/* Has Reservation Link */}
        <Link
          to="/auth"
          className="inline-flex items-center gap-2 mt-8 text-sm opacity-80 hover:opacity-100 transition-opacity animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          <span>{t('hero.hasReservation')}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-primary-foreground/80 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

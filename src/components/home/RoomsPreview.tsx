import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Wifi, Wind, Tv, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const rooms = [
  {
    id: 1,
    name: 'Suíte Standard',
    nameEn: 'Standard Suite',
    nameEs: 'Suite Estándar',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    price: 350,
    amenities: ['wifi', 'ac', 'tv'],
    featured: false,
  },
  {
    id: 2,
    name: 'Suíte Deluxe',
    nameEn: 'Deluxe Suite',
    nameEs: 'Suite Deluxe',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
    price: 490,
    amenities: ['wifi', 'ac', 'tv', 'minibar'],
    featured: true,
  },
  {
    id: 3,
    name: 'Suíte Master',
    nameEn: 'Master Suite',
    nameEs: 'Suite Master',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
    price: 650,
    amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast'],
    featured: false,
  },
];

const amenityIcons: Record<string, typeof Wifi> = {
  wifi: Wifi,
  ac: Wind,
  tv: Tv,
  minibar: UtensilsCrossed,
  breakfast: UtensilsCrossed,
};

export function RoomsPreview() {
  const { t, i18n } = useTranslation();

  const getRoomName = (room: typeof rooms[0]) => {
    if (i18n.language === 'en-US') return room.nameEn;
    if (i18n.language === 'es-ES') return room.nameEs;
    return room.name;
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            {t('rooms.title')}
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            {t('rooms.subtitle')}
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card
              key={room.id}
              className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={getRoomName(room)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {room.featured && (
                  <Badge className="absolute top-4 left-4 bg-golden text-golden-dark">
                    Popular
                  </Badge>
                )}
              </div>

              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold mb-2">
                  {getRoomName(room)}
                </h3>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity];
                    return (
                      <div
                        key={amenity}
                        className="flex items-center gap-1 text-xs text-muted-foreground"
                      >
                        <Icon className="h-3 w-3" />
                        <span>{t(`rooms.amenities.${amenity}`)}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Price */}
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-sm text-muted-foreground">{t('rooms.from')}</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-primary">R$ {room.price}</span>
                      <span className="text-sm text-muted-foreground">{t('rooms.perNight')}</span>
                    </div>
                  </div>
                  <Link to={`/rooms/${room.id}`}>
                    <Button variant="outline" size="sm">
                      {t('rooms.viewDetails')}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to="/rooms">
            <Button size="lg" variant="outline" className="px-8">
              {t('rooms.title')} →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { Wifi, Wind, Tv, UtensilsCrossed, Users, Maximize } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const rooms = [
  {
    id: 1,
    name: 'Suíte Standard',
    nameEn: 'Standard Suite',
    nameEs: 'Suite Estándar',
    description: 'Aconchegante suíte com vista para o jardim, perfeita para casais.',
    descriptionEn: 'Cozy suite with garden view, perfect for couples.',
    descriptionEs: 'Acogedora suite con vista al jardín, perfecta para parejas.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
    ],
    price: 350,
    capacity: 2,
    size: 25,
    amenities: ['wifi', 'ac', 'tv'],
    featured: false,
  },
  {
    id: 2,
    name: 'Suíte Deluxe',
    nameEn: 'Deluxe Suite',
    nameEs: 'Suite Deluxe',
    description: 'Espaçosa suíte com varanda privativa e vista parcial para o mar.',
    descriptionEn: 'Spacious suite with private balcony and partial sea view.',
    descriptionEs: 'Amplia suite con balcón privado y vista parcial al mar.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
    ],
    price: 490,
    capacity: 3,
    size: 35,
    amenities: ['wifi', 'ac', 'tv', 'minibar'],
    featured: true,
  },
  {
    id: 3,
    name: 'Suíte Master',
    nameEn: 'Master Suite',
    nameEs: 'Suite Master',
    description: 'Nossa melhor acomodação, com ampla varanda e banheira de hidromassagem.',
    descriptionEn: 'Our best accommodation, with large balcony and jacuzzi.',
    descriptionEs: 'Nuestra mejor alojamiento, con amplio balcón y jacuzzi.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
    ],
    price: 650,
    capacity: 4,
    size: 50,
    amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast'],
    featured: false,
  },
  {
    id: 4,
    name: 'Suíte Família',
    nameEn: 'Family Suite',
    nameEs: 'Suite Familiar',
    description: 'Ideal para famílias, com dois ambientes e cozinha compacta.',
    descriptionEn: 'Ideal for families, with two rooms and compact kitchen.',
    descriptionEs: 'Ideal para familias, con dos ambientes y cocina compacta.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    price: 780,
    capacity: 5,
    size: 60,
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

const Rooms = () => {
  const { t, i18n } = useTranslation();

  const getRoomName = (room: typeof rooms[0]) => {
    if (i18n.language === 'en-US') return room.nameEn;
    if (i18n.language === 'es-ES') return room.nameEs;
    return room.name;
  };

  const getRoomDescription = (room: typeof rooms[0]) => {
    if (i18n.language === 'en-US') return room.descriptionEn;
    if (i18n.language === 'es-ES') return room.descriptionEs;
    return room.description;
  };

  return (
    <>
      <Helmet>
        <title>Suítes e Quartos | Recanto Caiçara - Pousada em Caraíva</title>
        <meta
          name="description"
          content="Conheça nossas suítes confortáveis em Caraíva. Standard, Deluxe, Master e Família - todas com Wi-Fi, ar-condicionado e café da manhã."
        />
      </Helmet>

      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              {t('rooms.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('rooms.subtitle')}
            </p>
          </div>
        </section>

        {/* Rooms List */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="space-y-12">
              {rooms.map((room, index) => (
                <Card
                  key={room.id}
                  className={`overflow-hidden border-none shadow-lg ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="grid lg:grid-cols-2">
                    {/* Image */}
                    <div className={`relative h-80 lg:h-auto ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <img
                        src={room.image}
                        alt={getRoomName(room)}
                        className="w-full h-full object-cover"
                      />
                      {room.featured && (
                        <Badge className="absolute top-4 left-4 bg-golden text-golden-dark">
                          Mais Popular
                        </Badge>
                      )}
                    </div>

                    {/* Content */}
                    <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                      <h2 className="font-display text-3xl font-bold mb-4">
                        {getRoomName(room)}
                      </h2>
                      <p className="text-muted-foreground mb-6">
                        {getRoomDescription(room)}
                      </p>

                      {/* Room Info */}
                      <div className="flex flex-wrap gap-4 mb-6">
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-primary" />
                          <span>Até {room.capacity} pessoas</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Maximize className="h-4 w-4 text-primary" />
                          <span>{room.size}m²</span>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="flex flex-wrap gap-3 mb-8">
                        {room.amenities.map((amenity) => {
                          const Icon = amenityIcons[amenity];
                          return (
                            <div
                              key={amenity}
                              className="flex items-center gap-2 bg-secondary px-3 py-2 rounded-full text-sm"
                            >
                              <Icon className="h-4 w-4 text-primary" />
                              <span>{t(`rooms.amenities.${amenity}`)}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-sm text-muted-foreground">{t('rooms.from')}</span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-bold text-primary">
                              R$ {room.price}
                            </span>
                            <span className="text-muted-foreground">{t('rooms.perNight')}</span>
                          </div>
                        </div>
                        <Link to={`/reservation?room=${room.id}`}>
                          <Button size="lg" className="bg-primary hover:bg-primary/90">
                            {t('rooms.book')}
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Rooms;

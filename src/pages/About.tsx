import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/layout';
import { MapPin, Heart, Users, Award } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: MapPin,
      title: 'Localização Privilegiada',
      description: 'A apenas 300 metros da praia mais bonita de Caraíva.',
    },
    {
      icon: Heart,
      title: 'Atendimento Familiar',
      description: 'Somos uma família que ama receber bem nossos hóspedes.',
    },
    {
      icon: Users,
      title: 'Experiência Autêntica',
      description: 'Viva a verdadeira cultura caiçara em cada detalhe.',
    },
    {
      icon: Award,
      title: 'Reconhecimento',
      description: 'Nota 9.8 no Booking.com com centenas de avaliações positivas.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Sobre Nós | Recanto Caiçara - Pousada em Caraíva</title>
        <meta
          name="description"
          content="Conheça a história do Recanto Caiçara. Uma pousada familiar em Caraíva com atendimento personalizado e experiência autêntica."
        />
      </Helmet>

      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              {t('about.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('about.subtitle')}
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
                  alt="Recanto Caiçara"
                  className="rounded-2xl shadow-xl"
                />
              </div>
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                  Nossa História
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    O Recanto Caiçara nasceu de um sonho: criar um refúgio onde os hóspedes pudessem 
                    experimentar a verdadeira essência de Caraíva, uma das vilas mais preservadas da Bahia.
                  </p>
                  <p>
                    Localizado no coração da vila, oferecemos uma experiência única que combina o 
                    charme rústico da região com todo o conforto que você merece para suas férias perfeitas.
                  </p>
                  <p>
                    Nossa pousada é administrada por uma família apaixonada por hospitalidade, 
                    que se dedica a fazer de cada estadia um momento inesquecível.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
              Por que escolher o Recanto Caiçara?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
              Conheça Nossos Espaços
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
              ].map((image, index) => (
                <div
                  key={index}
                  className="aspect-square overflow-hidden rounded-xl"
                >
                  <img
                    src={image}
                    alt={`Recanto Caiçara ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;

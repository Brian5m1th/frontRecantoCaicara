import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/layout';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

const Contact = () => {
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: t('contact.address'),
      value: 'Rua da Praia, s/n - Caraíva, Porto Seguro - BA',
    },
    {
      icon: Phone,
      label: t('contact.phone'),
      value: '+55 (73) 99999-9999',
    },
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'contato@recantocaicara.com.br',
    },
    {
      icon: Clock,
      label: 'Horário de Atendimento',
      value: 'Seg - Dom: 8h às 22h',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contato | Recanto Caiçara - Pousada em Caraíva</title>
        <meta
          name="description"
          content="Entre em contato com o Recanto Caiçara. Estamos disponíveis via WhatsApp, telefone e e-mail para tirar suas dúvidas e fazer sua reserva."
        />
      </Helmet>

      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              {t('contact.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('contact.subtitle')}
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="font-display text-3xl font-bold mb-8">
                  Informações de Contato
                </h2>
                
                <div className="space-y-6 mb-8">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{info.label}</p>
                        <p className="text-muted-foreground">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                        <MessageCircle className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">WhatsApp</h3>
                        <p className="text-sm text-muted-foreground">
                          Atendimento rápido e personalizado
                        </p>
                      </div>
                      <a
                        href="https://wa.me/5573999999999?text=Olá! Gostaria de mais informações sobre o Recanto Caiçara."
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button className="bg-green-500 hover:bg-green-600">
                          Iniciar Conversa
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Map */}
                <div className="mt-8 rounded-xl overflow-hidden h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15408.557477869742!2d-39.15!3d-16.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQ4JzAwLjAiUyAzOcKwMDknMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localização do Recanto Caiçara"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <Card>
                  <CardContent className="p-8">
                    <h2 className="font-display text-2xl font-bold mb-6">
                      Envie uma Mensagem
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t('contact.form.name')}
                        </label>
                        <Input
                          placeholder="Seu nome completo"
                          required
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t('contact.form.email')}
                        </label>
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          required
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Telefone
                        </label>
                        <Input
                          type="tel"
                          placeholder="(00) 00000-0000"
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t('contact.form.message')}
                        </label>
                        <Textarea
                          placeholder="Como podemos ajudar?"
                          rows={5}
                          required
                        />
                      </div>
                      <Button type="submit" size="lg" className="w-full">
                        {t('contact.form.send')}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;

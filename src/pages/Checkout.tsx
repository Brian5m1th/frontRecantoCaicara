import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/layout';
import { CreditCard, Lock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Checkout = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Processando pagamento...');
    setTimeout(() => {
      navigate('/confirmation');
    }, 2000);
  };

  return (
    <>
      <Helmet>
        <title>Checkout | Recanto Caiçara</title>
        <meta name="description" content="Finalize sua reserva no Recanto Caiçara com segurança." />
      </Helmet>

      <Layout>
        <section className="pt-32 pb-20 min-h-screen bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-center mb-8">
                {t('checkout.title')}
              </h1>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Guest Info */}
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('checkout.guestInfo')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Nome Completo
                            </label>
                            <Input placeholder="Seu nome" required className="h-12" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              CPF
                            </label>
                            <Input placeholder="000.000.000-00" required className="h-12" />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              E-mail
                            </label>
                            <Input type="email" placeholder="seu@email.com" required className="h-12" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Telefone
                            </label>
                            <Input type="tel" placeholder="(00) 00000-0000" required className="h-12" />
                          </div>
                        </div>
                      </form>
                    </CardContent>
                  </Card>

                  {/* Payment Info */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-primary" />
                        {t('checkout.paymentInfo')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Número do Cartão
                          </label>
                          <Input placeholder="0000 0000 0000 0000" required className="h-12" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Validade
                            </label>
                            <Input placeholder="MM/AA" required className="h-12" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              CVV
                            </label>
                            <Input placeholder="000" required className="h-12" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Nome no Cartão
                          </label>
                          <Input placeholder="NOME COMO NO CARTÃO" required className="h-12" />
                        </div>

                        <Button type="submit" size="lg" className="w-full mt-6">
                          <Lock className="h-4 w-4 mr-2" />
                          {t('checkout.confirm')}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                  <Card className="sticky top-24">
                    <CardHeader>
                      <CardTitle>{t('reservation.summary')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="pb-4 border-b">
                        <p className="font-semibold">Suíte Deluxe</p>
                        <p className="text-sm text-muted-foreground">
                          2 adultos • 5 noites
                        </p>
                      </div>

                      <div className="pb-4 border-b">
                        <div className="flex justify-between text-sm">
                          <span>Check-in</span>
                          <span>15/03/2024</span>
                        </div>
                        <div className="flex justify-between text-sm mt-1">
                          <span>Check-out</span>
                          <span>20/03/2024</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>R$ 2.450,00</span>
                        </div>
                        <div className="flex justify-between text-green-600">
                          <span>Desconto (15%)</span>
                          <span>- R$ 367,50</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <div className="flex justify-between text-xl font-bold">
                          <span>{t('reservation.total')}</span>
                          <span className="text-primary">R$ 2.082,50</span>
                        </div>
                      </div>

                      {/* Security Badge */}
                      <div className="pt-4 mt-4 border-t">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Shield className="h-4 w-4 text-green-600" />
                          <span>Pagamento seguro e criptografado</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Checkout;

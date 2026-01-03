import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/layout';
import { CheckCircle, Calendar, Mail, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const Confirmation = () => {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>Reserva Confirmada | Recanto Caiçara</title>
        <meta name="description" content="Sua reserva no Recanto Caiçara foi confirmada com sucesso!" />
      </Helmet>

      <Layout>
        <section className="pt-32 pb-20 min-h-screen bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              {/* Success Icon */}
              <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8 animate-scale-in">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>

              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">
                Reserva Confirmada!
              </h1>
              <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Sua reserva foi realizada com sucesso. Enviamos os detalhes para seu e-mail.
              </p>

              {/* Reservation Details */}
              <Card className="text-left mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-xl font-semibold">Detalhes da Reserva</h2>
                    <span className="font-mono text-sm text-muted-foreground">RES-2024-003</span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Suíte</p>
                      <p className="font-semibold">Suíte Deluxe</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Hóspedes</p>
                      <p className="font-semibold">2 adultos</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Check-in</p>
                      <p className="font-semibold">15/03/2024 às 14h00</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Check-out</p>
                      <p className="font-semibold">20/03/2024 às 12h00</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Total Pago</span>
                      <span className="text-2xl font-bold text-primary">R$ 2.082,50</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <Button size="lg" className="gap-2">
                  <Download className="h-5 w-5" />
                  Baixar Comprovante
                </Button>
                <Button size="lg" variant="outline" className="gap-2">
                  <Calendar className="h-5 w-5" />
                  Adicionar ao Calendário
                </Button>
              </div>

              {/* Info */}
              <div className="mt-12 p-6 bg-primary/5 rounded-xl animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold mb-1">Confira seu e-mail</h3>
                    <p className="text-sm text-muted-foreground">
                      Enviamos todos os detalhes da sua reserva, incluindo informações de check-in
                      e dicas para aproveitar sua estadia em Caraíva.
                    </p>
                  </div>
                </div>
              </div>

              {/* Back to Home */}
              <Link to="/" className="inline-block mt-8">
                <Button variant="ghost" size="lg">
                  ← Voltar ao Início
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Confirmation;

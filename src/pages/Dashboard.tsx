import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/layout';
import { Calendar, MapPin, CreditCard, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Mock reservations data
const reservations = [
  {
    id: 'RES-2024-001',
    room: 'Suíte Deluxe',
    checkIn: '2024-03-15',
    checkOut: '2024-03-20',
    guests: 2,
    total: 2082.5,
    status: 'confirmed',
  },
  {
    id: 'RES-2024-002',
    room: 'Suíte Master',
    checkIn: '2024-06-01',
    checkOut: '2024-06-05',
    guests: 3,
    total: 2210,
    status: 'pending',
  },
];

const Dashboard = () => {
  const { t } = useTranslation();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-500">Confirmada</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500">Pendente</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Cancelada</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <>
      <Helmet>
        <title>Minhas Reservas | Recanto Caiçara</title>
        <meta
          name="description"
          content="Gerencie suas reservas no Recanto Caiçara. Visualize reservas atuais, histórico e baixe comprovantes."
        />
      </Helmet>

      <Layout>
        <section className="pt-32 pb-20 min-h-screen bg-secondary">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="mb-8">
              <h1 className="font-display text-3xl md:text-4xl font-bold">
                {t('nav.myReservations')}
              </h1>
              <p className="text-muted-foreground mt-2">
                Gerencie suas reservas e visualize seu histórico
              </p>
            </div>

            {/* Stats */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">2</p>
                      <p className="text-sm text-muted-foreground">Reservas Ativas</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-golden/20 flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-golden-dark" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">5</p>
                      <p className="text-sm text-muted-foreground">Estadias Realizadas</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <CreditCard className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">R$ 624</p>
                      <p className="text-sm text-muted-foreground">Total Economizado</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Reservations List */}
            <Card>
              <CardHeader>
                <CardTitle>Suas Reservas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reservations.map((reservation) => (
                    <div
                      key={reservation.id}
                      className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-mono text-sm text-muted-foreground">
                            {reservation.id}
                          </span>
                          {getStatusBadge(reservation.status)}
                        </div>
                        <h3 className="font-semibold">{reservation.room}</h3>
                        <p className="text-sm text-muted-foreground">
                          {reservation.checkIn} → {reservation.checkOut} • {reservation.guests} hóspedes
                        </p>
                      </div>
                      <div className="flex items-center gap-4 mt-4 md:mt-0">
                        <div className="text-right">
                          <p className="font-bold text-primary">
                            R$ {reservation.total.toFixed(2)}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Comprovante
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Dashboard;

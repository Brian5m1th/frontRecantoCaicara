import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useSearchParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { Calendar, Users, Minus, Plus, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format, differenceInDays, addDays } from 'date-fns';
import { ptBR, enUS, es } from 'date-fns/locale';
import { cn } from '@/lib/utils';

const rooms = [
  { id: 1, name: 'Suíte Standard', price: 350 },
  { id: 2, name: 'Suíte Deluxe', price: 490 },
  { id: 3, name: 'Suíte Master', price: 650 },
  { id: 4, name: 'Suíte Família', price: 780 },
];

const Reservation = () => {
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const selectedRoomId = searchParams.get('room');

  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState(
    selectedRoomId ? rooms.find(r => r.id === parseInt(selectedRoomId)) : rooms[0]
  );

  const getLocale = () => {
    if (i18n.language === 'en-US') return enUS;
    if (i18n.language === 'es-ES') return es;
    return ptBR;
  };

  const nights = checkIn && checkOut ? differenceInDays(checkOut, checkIn) : 0;
  const subtotal = selectedRoom ? selectedRoom.price * nights : 0;
  const discount = subtotal * 0.15;
  const total = subtotal - discount;

  return (
    <>
      <Helmet>
        <title>Reservar | Recanto Caiçara - Pousada em Caraíva</title>
        <meta
          name="description"
          content="Simule e faça sua reserva no Recanto Caiçara. Escolha as datas, número de hóspedes e garanta até 15% de desconto reservando direto."
        />
      </Helmet>

      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              {t('reservation.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('reservation.subtitle')}
            </p>
          </div>
        </section>

        {/* Reservation Form */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Dates */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Datas da Estadia
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Check-in */}
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t('reservation.checkIn')}
                        </label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                'w-full justify-start text-left font-normal h-12',
                                !checkIn && 'text-muted-foreground'
                              )}
                            >
                              <Calendar className="mr-2 h-4 w-4" />
                              {checkIn
                                ? format(checkIn, 'PPP', { locale: getLocale() })
                                : 'Selecione a data'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarComponent
                              mode="single"
                              selected={checkIn}
                              onSelect={(date) => {
                                setCheckIn(date);
                                if (date && (!checkOut || checkOut <= date)) {
                                  setCheckOut(addDays(date, 1));
                                }
                              }}
                              disabled={(date) => date < new Date()}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      {/* Check-out */}
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t('reservation.checkOut')}
                        </label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                'w-full justify-start text-left font-normal h-12',
                                !checkOut && 'text-muted-foreground'
                              )}
                            >
                              <Calendar className="mr-2 h-4 w-4" />
                              {checkOut
                                ? format(checkOut, 'PPP', { locale: getLocale() })
                                : 'Selecione a data'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarComponent
                              mode="single"
                              selected={checkOut}
                              onSelect={setCheckOut}
                              disabled={(date) => date <= (checkIn || new Date())}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Guests */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      {t('reservation.guests')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{t('reservation.adults')}</p>
                          <p className="text-sm text-muted-foreground">13+ anos</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setAdults(Math.max(1, adults - 1))}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-semibold">{adults}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setAdults(Math.min(6, adults + 1))}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{t('reservation.children')}</p>
                          <p className="text-sm text-muted-foreground">0-12 anos</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setChildren(Math.max(0, children - 1))}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-semibold">{children}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setChildren(Math.min(4, children + 1))}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Room Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle>Escolha sua Suíte</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {rooms.map((room) => (
                        <button
                          key={room.id}
                          onClick={() => setSelectedRoom(room)}
                          className={cn(
                            'p-4 rounded-lg border-2 text-left transition-all',
                            selectedRoom?.id === room.id
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/50'
                          )}
                        >
                          <p className="font-semibold">{room.name}</p>
                          <p className="text-primary font-bold mt-1">
                            R$ {room.price}
                            <span className="text-muted-foreground font-normal text-sm">
                              /noite
                            </span>
                          </p>
                        </button>
                      ))}
                    </div>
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
                    {selectedRoom && (
                      <div className="pb-4 border-b">
                        <p className="font-semibold">{selectedRoom.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {adults} adulto(s){children > 0 && `, ${children} criança(s)`}
                        </p>
                      </div>
                    )}

                    {checkIn && checkOut && (
                      <div className="pb-4 border-b">
                        <div className="flex justify-between text-sm">
                          <span>Check-in</span>
                          <span>{format(checkIn, 'dd/MM/yyyy')}</span>
                        </div>
                        <div className="flex justify-between text-sm mt-1">
                          <span>Check-out</span>
                          <span>{format(checkOut, 'dd/MM/yyyy')}</span>
                        </div>
                        <div className="flex justify-between text-sm mt-1 text-primary font-medium">
                          <span>{nights} {t('reservation.nights')}</span>
                        </div>
                      </div>
                    )}

                    {nights > 0 && selectedRoom && (
                      <>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>R$ {subtotal.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-green-600">
                            <span>Desconto (15%)</span>
                            <span>- R$ {discount.toFixed(2)}</span>
                          </div>
                        </div>

                        <div className="pt-4 border-t">
                          <div className="flex justify-between text-xl font-bold">
                            <span>{t('reservation.total')}</span>
                            <span className="text-primary">R$ {total.toFixed(2)}</span>
                          </div>
                        </div>

                        <Link to="/checkout" className="block">
                          <Button size="lg" className="w-full mt-4">
                            {t('reservation.continue')}
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </>
                    )}

                    {(!checkIn || !checkOut || nights === 0) && (
                      <p className="text-center text-muted-foreground py-4">
                        Selecione as datas para ver o resumo
                      </p>
                    )}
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

export default Reservation;

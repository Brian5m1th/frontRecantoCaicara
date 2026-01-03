import { useTranslation } from 'react-i18next';
import { Check, X, MessageCircle, Gift, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function BenefitsSection() {
  const { t } = useTranslation();

  const benefits = [
    {
      number: '01',
      icon: Shield,
      title: t('benefits.bestPrice.title'),
      description: t('benefits.bestPrice.description'),
    },
    {
      number: '02',
      icon: Gift,
      title: t('benefits.exclusiveBenefits.title'),
      description: t('benefits.exclusiveBenefits.description'),
    },
    {
      number: '03',
      icon: MessageCircle,
      title: t('benefits.directService.title'),
      description: t('benefits.directService.description'),
    },
  ];

  const otaItems = [
    t('benefits.ota.item1'),
    t('benefits.ota.item2'),
    t('benefits.ota.item3'),
    t('benefits.ota.item4'),
  ];

  const directItems = [
    t('benefits.direct.item1'),
    t('benefits.direct.item2'),
    t('benefits.direct.item3'),
    t('benefits.direct.item4'),
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium uppercase tracking-wider text-sm">
            {t('benefits.discover')}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">
            {t('benefits.exclusiveTitle')}
          </h2>
        </div>

        {/* Sub-header */}
        <div className="text-center mb-12">
          <h3 className="font-display text-2xl md:text-3xl font-semibold">
            {t('benefits.whyBook')} <span className="text-primary">{t('benefits.directWithUs')}</span>
          </h3>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            {t('benefits.description')}
          </p>
        </div>

        {/* Benefits Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-none bg-card"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <span className="text-4xl font-display font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                    {benefit.number}
                  </span>
                  <div>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h4 className="font-display text-xl font-semibold mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {benefit.description}
                    </p>
                    <button className="text-primary text-sm font-medium mt-4 hover:underline">
                      {t('benefits.learnMore')} →
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* OTA Card */}
          <Card className="border-border">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">OTA</span>
                <h4 className="font-display text-xl font-semibold mt-2">{t('benefits.ota.title')}</h4>
                <p className="text-sm text-muted-foreground">{t('benefits.ota.subtitle')}</p>
              </div>
              <ul className="space-y-3">
                {otaItems.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-muted-foreground">
                    <X className="h-5 w-5 text-destructive shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Direct Card */}
          <Card className="border-2 border-primary relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                {t('benefits.bestOption')}
              </span>
            </div>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <span className="text-xs uppercase tracking-wider text-primary font-medium">✨</span>
                <h4 className="font-display text-xl font-semibold mt-2">{t('benefits.direct.title')}</h4>
                <p className="text-sm text-muted-foreground">{t('benefits.direct.subtitle')}</p>
              </div>
              <ul className="space-y-3">
                {directItems.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16">
          <div className="text-center">
            <span className="font-display text-4xl md:text-5xl font-bold text-primary">15%</span>
            <p className="text-sm text-muted-foreground mt-2">{t('benefits.stats.savings')}</p>
          </div>
          <div className="text-center">
            <span className="font-display text-4xl md:text-5xl font-bold text-primary">9.8</span>
            <p className="text-sm text-muted-foreground mt-2">{t('benefits.stats.rating')}</p>
          </div>
          <div className="text-center">
            <span className="font-display text-4xl md:text-5xl font-bold text-primary">500+</span>
            <p className="text-sm text-muted-foreground mt-2">{t('benefits.stats.guests')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

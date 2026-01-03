import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display text-xl">RC</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">Recanto Caiçara</h3>
                <p className="text-sm opacity-70">Caraíva • Bahia</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">
              {t('footer.quickLinks')}
            </h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('nav.home')}
              </Link>
              <Link to="/about" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('nav.about')}
              </Link>
              <Link to="/rooms" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('nav.rooms')}
              </Link>
              <Link to="/reservation" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('nav.reservation')}
              </Link>
              <Link to="/contact" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('nav.contact')}
              </Link>
            </nav>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">
              {t('footer.policies')}
            </h4>
            <nav className="flex flex-col gap-2">
              <Link to="/policies/privacy" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('footer.privacyPolicy')}
              </Link>
              <Link to="/policies/terms" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('footer.terms')}
              </Link>
              <Link to="/policies/lgpd" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('footer.lgpd')}
              </Link>
              <Link to="/policies/cancellation" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {t('footer.cancellation')}
              </Link>
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">
              {t('contact.title')}
            </h4>
            <div className="flex flex-col gap-3 mb-6">
              <div className="flex items-center gap-3 text-sm opacity-80">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Caraíva, Porto Seguro - BA</span>
              </div>
              <div className="flex items-center gap-3 text-sm opacity-80">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+55 (73) 99999-9999</span>
              </div>
              <div className="flex items-center gap-3 text-sm opacity-80">
                <Mail className="h-4 w-4 shrink-0" />
                <span>contato@recantocaicara.com.br</span>
              </div>
            </div>

            <h4 className="font-semibold mb-3">{t('footer.followUs')}</h4>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10 text-center">
          <p className="text-sm opacity-60">
            © {currentYear} Recanto Caiçara. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}

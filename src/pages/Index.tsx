import { Helmet } from 'react-helmet-async';
import { Layout } from '@/components/layout';
import { HeroSection, BenefitsSection, RoomsPreview } from '@/components/home';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Recanto Caiçara | Pousada em Caraíva - Bahia</title>
        <meta
          name="description"
          content="Descubra o Recanto Caiçara, sua pousada em Caraíva. A 300m da praia, com piscina natural e atendimento personalizado. Reserve direto e economize até 15%."
        />
        <meta name="keywords" content="pousada caraíva, hospedagem caraíva, hotel bahia, recanto caiçara" />
        <link rel="canonical" href="https://recantocaicara.com.br" />
      </Helmet>
      
      <Layout>
        <HeroSection />
        <BenefitsSection />
        <RoomsPreview />
      </Layout>
    </>
  );
};

export default Index;

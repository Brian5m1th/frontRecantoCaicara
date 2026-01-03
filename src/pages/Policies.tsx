import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/layout';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const policyContent: Record<string, { title: string; content: string }> = {
  privacy: {
    title: 'Política de Privacidade',
    content: `
# Política de Privacidade

## 1. Coleta de Informações
Coletamos informações pessoais quando você faz uma reserva, incluindo nome, e-mail, telefone e dados de pagamento.

## 2. Uso das Informações
Suas informações são usadas para:
- Processar reservas
- Enviar confirmações e atualizações
- Melhorar nossos serviços
- Comunicar ofertas especiais (com seu consentimento)

## 3. Proteção de Dados
Implementamos medidas de segurança para proteger suas informações pessoais contra acesso não autorizado.

## 4. Compartilhamento
Não vendemos ou compartilhamos suas informações com terceiros, exceto quando necessário para processar sua reserva.

## 5. Seus Direitos
Você tem direito a acessar, corrigir ou excluir suas informações pessoais a qualquer momento.
    `,
  },
  terms: {
    title: 'Termos de Uso',
    content: `
# Termos de Uso

## 1. Aceitação dos Termos
Ao usar nosso site, você concorda com estes termos de uso.

## 2. Reservas
- Check-in: 14h00
- Check-out: 12h00
- Reservas sujeitas a disponibilidade
- Pagamento integral no momento da reserva

## 3. Cancelamento
- Até 7 dias antes: reembolso integral
- 3-7 dias antes: 50% do valor
- Menos de 3 dias: sem reembolso

## 4. Regras da Pousada
- Proibido fumar nas dependências
- Animais de estimação não permitidos
- Silêncio após 22h00

## 5. Responsabilidades
O Recanto Caiçara não se responsabiliza por objetos de valor deixados nas dependências.
    `,
  },
  lgpd: {
    title: 'LGPD - Lei Geral de Proteção de Dados',
    content: `
# LGPD - Lei Geral de Proteção de Dados

## Seus Direitos sob a LGPD

De acordo com a Lei nº 13.709/2018, você tem os seguintes direitos:

### 1. Confirmação e Acesso
Você pode confirmar a existência de tratamento de dados e acessar seus dados pessoais.

### 2. Correção
Você pode solicitar a correção de dados incompletos, inexatos ou desatualizados.

### 3. Anonimização ou Eliminação
Você pode solicitar a anonimização, bloqueio ou eliminação de dados desnecessários.

### 4. Portabilidade
Você pode solicitar a portabilidade dos dados a outro fornecedor de serviço.

### 5. Revogação do Consentimento
Você pode revogar o consentimento a qualquer momento.

## Como Exercer Seus Direitos

Entre em contato conosco através do e-mail: lgpd@recantocaicara.com.br
    `,
  },
  cancellation: {
    title: 'Política de Cancelamento',
    content: `
# Política de Cancelamento

## Cancelamento pelo Hóspede

### Até 7 dias antes do check-in
- Reembolso integral do valor pago
- Crédito para futuras reservas disponível

### De 3 a 7 dias antes do check-in
- Reembolso de 50% do valor pago
- Ou crédito integral para nova reserva em até 6 meses

### Menos de 3 dias antes do check-in
- Sem reembolso
- Possibilidade de remarcar mediante disponibilidade

## Cancelamento pela Pousada

Em casos excepcionais em que precisarmos cancelar sua reserva:
- Reembolso integral imediato
- Desconto de 20% em reserva futura

## No-Show

Em caso de não comparecimento sem aviso prévio:
- Não há reembolso
- A reserva será cancelada após 24h

## Como Cancelar

Para cancelar sua reserva, entre em contato via WhatsApp ou e-mail com seu número de reserva.
    `,
  },
};

const Policies = () => {
  const { t } = useTranslation();
  const { type } = useParams<{ type: string }>();

  const policy = policyContent[type || ''];

  if (!policy) {
    return (
      <Layout>
        <section className="pt-32 pb-20 min-h-screen">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl font-bold mb-4">
              Página não encontrada
            </h1>
            <Link to="/">
              <Button>Voltar ao início</Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>{policy.title} | Recanto Caiçara</title>
        <meta name="description" content={`${policy.title} do Recanto Caiçara.`} />
      </Helmet>

      <Layout>
        <section className="pt-32 pb-20 min-h-screen">
          <div className="container mx-auto px-4">
            <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>

            <div className="max-w-3xl mx-auto prose prose-lg">
              <h1 className="font-display">{policy.title}</h1>
              <div className="whitespace-pre-wrap text-muted-foreground">
                {policy.content}
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Policies;

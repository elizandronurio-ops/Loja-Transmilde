import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SeoHead, { SITE_URL } from '../../components/feature/SeoHead';

const faqs = [
  {
    category: 'Encomendas',
    items: [
      {
        q: 'Como posso fazer uma encomenda?',
        a: 'Pode fazer a sua encomenda diretamente no nosso site, adicionando os produtos ao carrinho e seguindo o processo de checkout. Também pode contactar-nos via WhatsApp (+244 930 649 990) ou email (info@transmilde.ao).',
      },
      {
        q: 'Quais são os métodos de pagamento aceites?',
        a: 'Aceitamos transferência bancária, pagamento por referência Multicaixa e pagamento na entrega (apenas para Luanda). Para encomendas empresariais, também aceitamos pagamento por fatura.',
      },
      {
        q: 'Posso cancelar ou alterar a minha encomenda?',
        a: 'Pode cancelar ou alterar a sua encomenda até 24 horas após a confirmação, desde que ainda não tenha sido processada para envio. Contacte-nos o mais rapidamente possível via WhatsApp ou email.',
      },
      {
        q: 'Como acompanho o estado da minha encomenda?',
        a: 'Após a confirmação do pagamento, receberá um email com as informações de acompanhamento. Também pode contactar-nos diretamente para obter atualizações sobre a sua encomenda.',
      },
    ],
  },
  {
    category: 'Entregas',
    items: [
      {
        q: 'Qual é o prazo de entrega?',
        a: 'Para Luanda (Kilamba e arredores), o prazo de entrega é de 1 a 2 dias úteis. Para outras zonas de Luanda, pode ser de 2 a 4 dias úteis. Entregas fora de Luanda são acordadas caso a caso.',
      },
      {
        q: 'Qual é o custo de entrega?',
        a: 'O custo de entrega varia consoante a localização. Para o Kilamba e zonas próximas, a entrega pode ser gratuita em encomendas acima de 50.000 Kz. Consulte-nos para obter informações específicas para a sua zona.',
      },
      {
        q: 'Fazem entregas fora de Luanda?',
        a: 'Sim, fazemos entregas para outras províncias de Angola através de transportadoras parceiras. O prazo e custo são calculados conforme o destino. Contacte-nos para um orçamento.',
      },
    ],
  },
  {
    category: 'Produtos e Garantia',
    items: [
      {
        q: 'Os produtos têm garantia?',
        a: 'Sim, todos os nossos produtos são originais e acompanham a garantia do fabricante. O período de garantia varia por produto, geralmente entre 1 e 3 anos. A informação de garantia está indicada em cada produto.',
      },
      {
        q: 'O que fazer se o produto chegar com defeito?',
        a: 'Se receber um produto com defeito, contacte-nos em até 7 dias após a entrega via WhatsApp ou email com fotos do produto e da embalagem. Trataremos da substituição ou reparação sem custos adicionais.',
      },
      {
        q: 'Vendem produtos recondicionados?',
        a: 'Não. Todos os produtos que vendemos são novos e originais, com garantia de fábrica. Não comercializamos produtos recondicionados ou de segunda mão.',
      },
      {
        q: 'Posso devolver um produto?',
        a: 'Aceitamos devoluções em até 14 dias após a entrega, desde que o produto esteja em perfeitas condições, na embalagem original e sem sinais de uso. Produtos com defeito têm prazo alargado conforme a garantia.',
      },
    ],
  },
  {
    category: 'Empresa e Suporte',
    items: [
      {
        q: 'Fazem faturação para empresas?',
        a: 'Sim, emitimos fatura com todos os dados fiscais necessários. Para encomendas empresariais, contacte-nos para condições especiais de pagamento e preços por volume.',
      },
      {
        q: 'Têm loja física?',
        a: 'Sim, estamos localizados no Kilamba, Luanda. Pode visitar-nos para ver os produtos pessoalmente. Recomendamos que contacte antes para confirmar a disponibilidade do produto que pretende.',
      },
      {
        q: 'Como posso contactar o suporte técnico?',
        a: 'O nosso suporte técnico está disponível via WhatsApp (+244 930 649 990) de segunda a sexta, das 8h às 18h, e aos sábados das 9h às 13h. Também pode enviar email para info@transmilde.ao.',
      },
    ],
  },
];

export default function FaqPage() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpenItem(openItem === key ? null : key);
  };

  const faqJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Como posso fazer uma encomenda?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Pode fazer a sua encomenda diretamente no nosso site, adicionando os produtos ao carrinho e seguindo o processo de checkout. Também pode contactar-nos via WhatsApp (+244 930 649 990) ou email (info@transmilde.ao).'
          }
        },
        {
          '@type': 'Question',
          'name': 'Quais são os métodos de pagamento aceites?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Aceitamos transferência bancária, pagamento por referência Multicaixa e pagamento na entrega (apenas para Luanda). Para encomendas empresariais, também aceitamos pagamento por fatura.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Qual é o prazo de entrega?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Para Luanda (Kilamba e arredores), o prazo de entrega é de 1 a 2 dias úteis. Para outras zonas de Luanda, pode ser de 2 a 4 dias úteis. Entregas fora de Luanda são acordadas caso a caso.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Os produtos têm garantia?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Sim, todos os nossos produtos são originais e acompanham a garantia do fabricante. O período de garantia varia por produto, geralmente entre 1 e 3 anos.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Posso devolver um produto?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Aceitamos devoluções em até 14 dias após a entrega, desde que o produto esteja em perfeitas condições, na embalagem original e sem sinais de uso.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Fazem faturação para empresas?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Sim, emitimos fatura com todos os dados fiscais necessários. Para encomendas empresariais, contacte-nos para condições especiais de pagamento e preços por volume.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Têm loja física?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Sim, estamos localizados no Kilamba, Luanda. Pode visitar-nos para ver os produtos pessoalmente.'
          }
        }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${SITE_URL}/faq`,
      'url': `${SITE_URL}/faq`,
      'name': 'Perguntas Frequentes – Transmilde Luanda | Equipamentos Informáticos Angola',
      'description': 'Respostas às dúvidas mais comuns sobre encomendas, entregas, garantia e suporte da Transmilde em Luanda, Angola.',
      'isPartOf': { '@id': `${SITE_URL}/#website` },
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'FAQ', 'item': `${SITE_URL}/faq` }
        ]
      }
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title="Perguntas Frequentes – Transmilde Luanda | Equipamentos Informáticos Angola"
        description="Respostas às dúvidas mais comuns sobre encomendas, entregas, garantia e suporte da Transmilde em Luanda, Angola. Saiba como comprar, pagar e receber os seus equipamentos informáticos."
        keywords="FAQ Transmilde, perguntas frequentes informática Angola, garantia produtos Luanda, entrega equipamentos Kilamba, suporte técnico Angola"
        canonical={`${SITE_URL}/faq`}
        jsonLd={faqJsonLd}
      />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#1e3a8a] text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-16 h-16 flex items-center justify-center bg-white/10 rounded-full mx-auto mb-4">
              <i className="ri-question-answer-line text-3xl"></i>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Perguntas Frequentes</h1>
            <p className="text-gray-200 text-base max-w-xl mx-auto">
              Encontre respostas às dúvidas mais comuns sobre os nossos produtos e serviços.
            </p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {faqs.map((section) => (
              <div key={section.category} className="mb-10">
                <h2 className="text-lg font-bold text-[#1e3a8a] mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-[#1e3a8a] rounded-full inline-block"></span>
                  {section.category}
                </h2>
                <div className="space-y-3">
                  {section.items.map((item, idx) => {
                    const key = `${section.category}-${idx}`;
                    const isOpen = openItem === key;
                    return (
                      <div
                        key={key}
                        className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
                      >
                        <button
                          onClick={() => toggle(key)}
                          className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-medium text-gray-900 text-sm pr-4">{item.q}</span>
                          <i
                            className={`ri-arrow-down-s-line text-xl text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          ></i>
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* CTA */}
            <div className="mt-12 bg-[#1e3a8a] rounded-2xl p-8 text-center text-white">
              <h3 className="text-xl font-bold mb-2">Não encontrou a sua resposta?</h3>
              <p className="text-gray-200 text-sm mb-6">
                A nossa equipa está disponível para ajudar. Contacte-nos diretamente.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://wa.me/244930649990"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-[#20BA5A] transition-colors cursor-pointer whitespace-nowrap text-sm"
                >
                  <i className="ri-whatsapp-line text-lg"></i>
                  WhatsApp
                </a>
                <Link
                  to="/contactos"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap text-sm"
                >
                  <i className="ri-mail-line text-lg"></i>
                  Enviar Mensagem
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

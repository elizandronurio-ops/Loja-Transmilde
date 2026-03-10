
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SeoHead, { SITE_URL } from '../../components/feature/SeoHead';

export default function TermosPage() {
  const termosJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}/termos`,
    'url': `${SITE_URL}/termos`,
    'name': 'Termos e Condições – Transmilde Luanda',
    'description': 'Termos e condições de utilização do website e compra na Transmilde, empresa de equipamentos informáticos em Luanda, Angola.',
    'isPartOf': { '@id': `${SITE_URL}/#website` },
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': `${SITE_URL}/` },
        { '@type': 'ListItem', 'position': 2, 'name': 'Termos e Condições', 'item': `${SITE_URL}/termos` }
      ]
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title="Termos e Condições – Transmilde Luanda"
        description="Termos e condições de utilização do website e compra na Transmilde, empresa de equipamentos informáticos em Luanda, Angola. Garantias, devoluções e pagamentos."
        keywords="termos condições Transmilde, condições compra Angola, garantia devolução informática Luanda, política compra equipamentos"
        canonical={`${SITE_URL}/termos`}
        jsonLd={termosJsonLd}
      />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#1e3a8a] text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-16 h-16 flex items-center justify-center bg-white/10 rounded-full mx-auto mb-4">
              <i className="ri-file-text-line text-3xl"></i>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Termos e Condições</h1>
            <p className="text-gray-200 text-sm">Última atualização: Janeiro de 2025</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 md:p-10 space-y-8 text-sm text-gray-700 leading-relaxed">

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">1. Identificação da Empresa</h2>
                <p>
                  A <strong>Transmilde</strong> é uma empresa sediada em Luanda, Angola, especializada na comercialização de equipamentos informáticos e consumíveis de escritório. Ao utilizar o nosso website ou efetuar uma compra, o utilizador aceita integralmente os presentes Termos e Condições.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">2. Âmbito de Aplicação</h2>
                <p>
                  Estes Termos e Condições aplicam-se a todas as transações realizadas através do website da Transmilde, bem como a qualquer comunicação ou acordo estabelecido entre a Transmilde e os seus clientes, sejam particulares ou empresas.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">3. Produtos e Disponibilidade</h2>
                <p className="mb-2">
                  Todos os produtos apresentados no nosso website estão sujeitos a disponibilidade de stock. A Transmilde reserva-se o direito de alterar, descontinuar ou atualizar produtos sem aviso prévio.
                </p>
                <p>
                  As imagens dos produtos são meramente ilustrativas. Embora nos esforcemos para apresentar imagens fiéis, podem existir pequenas variações em relação ao produto real.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">4. Preços e Pagamentos</h2>
                <p className="mb-2">
                  Todos os preços apresentados estão em Kwanzas (AOA) e incluem IVA, salvo indicação em contrário. A Transmilde reserva-se o direito de alterar preços a qualquer momento, sem aviso prévio.
                </p>
                <p className="mb-2">Os métodos de pagamento aceites são:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Transferência bancária</li>
                  <li>Referência Multicaixa</li>
                  <li>Pagamento na entrega (apenas Luanda)</li>
                  <li>Fatura a crédito (para clientes empresariais aprovados)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">5. Encomendas e Confirmação</h2>
                <p className="mb-2">
                  Uma encomenda só é considerada confirmada após a receção do comprovativo de pagamento ou aprovação de crédito. A Transmilde reserva-se o direito de recusar ou cancelar encomendas em caso de erro de preço, indisponibilidade de stock ou suspeita de fraude.
                </p>
                <p>
                  Após confirmação, o cliente receberá um email com os detalhes da encomenda e prazo estimado de entrega.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">6. Entregas</h2>
                <p className="mb-2">
                  As entregas são realizadas em Luanda e, mediante acordo prévio, noutras províncias de Angola. Os prazos de entrega são estimados e podem variar consoante a localização e disponibilidade.
                </p>
                <p>
                  A Transmilde não se responsabiliza por atrasos causados por fatores externos, como condições de trânsito, greves ou situações de força maior.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">7. Garantia e Devoluções</h2>
                <p className="mb-2">
                  Todos os produtos são novos e originais, acompanhados da garantia do fabricante. O período de garantia varia por produto e está indicado na ficha de cada artigo.
                </p>
                <p className="mb-2">
                  Aceitamos devoluções em até <strong>14 dias</strong> após a entrega, desde que o produto esteja em perfeitas condições, na embalagem original e sem sinais de uso. Produtos com defeito de fábrica têm cobertura pela garantia do fabricante.
                </p>
                <p>
                  Para iniciar uma devolução, contacte-nos via WhatsApp ou email com o número da encomenda e descrição do motivo.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">8. Propriedade Intelectual</h2>
                <p>
                  Todo o conteúdo deste website, incluindo textos, imagens, logótipos e design, é propriedade da Transmilde ou dos seus fornecedores e está protegido por direitos de autor. É proibida a reprodução, distribuição ou utilização sem autorização prévia por escrito.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">9. Limitação de Responsabilidade</h2>
                <p>
                  A Transmilde não se responsabiliza por danos indiretos, incidentais ou consequentes resultantes da utilização dos seus produtos ou serviços, para além do valor pago pelo produto em questão.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">10. Alterações aos Termos</h2>
                <p>
                  A Transmilde reserva-se o direito de alterar estes Termos e Condições a qualquer momento. As alterações entram em vigor imediatamente após publicação no website. O uso continuado do website após alterações constitui aceitação dos novos termos.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">11. Contactos</h2>
                <p>Para qualquer questão relacionada com estes Termos e Condições, contacte-nos:</p>
                <ul className="mt-2 space-y-1 pl-2">
                  <li><strong>Email:</strong> info@transmilde.ao</li>
                  <li><strong>WhatsApp:</strong> +244 930 649 990</li>
                  <li><strong>Morada:</strong> Luanda – Belas – Kilamba, Angola</li>
                </ul>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

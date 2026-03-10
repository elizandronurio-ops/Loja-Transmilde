
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SeoHead, { SITE_URL } from '../../components/feature/SeoHead';

export default function PrivacidadePage() {
  const privacidadeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}/privacidade`,
    'url': `${SITE_URL}/privacidade`,
    'name': 'Política de Privacidade – Transmilde Luanda',
    'description': 'Política de privacidade da Transmilde. Saiba como recolhemos, usamos e protegemos os seus dados pessoais em conformidade com a legislação angolana.',
    'isPartOf': { '@id': `${SITE_URL}/#website` },
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': `${SITE_URL}/` },
        { '@type': 'ListItem', 'position': 2, 'name': 'Política de Privacidade', 'item': `${SITE_URL}/privacidade` }
      ]
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title="Política de Privacidade – Transmilde Luanda"
        description="Política de privacidade da Transmilde. Saiba como recolhemos, usamos e protegemos os seus dados pessoais. Empresa de equipamentos informáticos em Luanda, Angola."
        keywords="política privacidade Transmilde, proteção dados Angola, RGPD Angola, privacidade informática Luanda"
        canonical={`${SITE_URL}/privacidade`}
        jsonLd={privacidadeJsonLd}
      />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#1e3a8a] text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-16 h-16 flex items-center justify-center bg-white/10 rounded-full mx-auto mb-4">
              <i className="ri-shield-user-line text-3xl"></i>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Política de Privacidade</h1>
            <p className="text-gray-200 text-sm">Última atualização: Janeiro de 2025</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 md:p-10 space-y-8 text-sm text-gray-700 leading-relaxed">

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">1. Responsável pelo Tratamento de Dados</h2>
                <p>
                  A <strong>Transmilde</strong>, com sede em Luanda – Belas – Kilamba, Angola, é a entidade responsável pelo tratamento dos dados pessoais recolhidos através deste website. Para questões relacionadas com privacidade, contacte-nos em <strong>info@transmilde.ao</strong>.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">2. Dados Recolhidos</h2>
                <p className="mb-2">Recolhemos os seguintes tipos de dados pessoais:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li><strong>Dados de identificação:</strong> nome completo, número de identificação fiscal (NIF)</li>
                  <li><strong>Dados de contacto:</strong> endereço de email, número de telefone/WhatsApp</li>
                  <li><strong>Dados de entrega:</strong> morada, cidade, província</li>
                  <li><strong>Dados de navegação:</strong> endereço IP, tipo de browser, páginas visitadas</li>
                  <li><strong>Dados de transação:</strong> histórico de encomendas e pagamentos</li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">3. Finalidade do Tratamento</h2>
                <p className="mb-2">Os seus dados são utilizados para:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Processar e gerir as suas encomendas</li>
                  <li>Comunicar sobre o estado das encomendas e entregas</li>
                  <li>Prestar suporte ao cliente</li>
                  <li>Emitir faturas e documentos fiscais</li>
                  <li>Melhorar os nossos produtos e serviços</li>
                  <li>Enviar comunicações de marketing (apenas com consentimento)</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">4. Base Legal para o Tratamento</h2>
                <p className="mb-2">O tratamento dos seus dados baseia-se em:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li><strong>Execução de contrato:</strong> para processar encomendas e entregas</li>
                  <li><strong>Obrigação legal:</strong> para emissão de faturas e cumprimento fiscal</li>
                  <li><strong>Interesse legítimo:</strong> para melhorar os nossos serviços e prevenir fraudes</li>
                  <li><strong>Consentimento:</strong> para envio de comunicações de marketing</li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">5. Partilha de Dados</h2>
                <p className="mb-2">Os seus dados pessoais não são vendidos a terceiros. Podemos partilhar dados com:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Transportadoras e parceiros de entrega (apenas dados necessários para a entrega)</li>
                  <li>Prestadores de serviços de pagamento (para processar transações)</li>
                  <li>Autoridades fiscais e regulatórias (quando legalmente obrigados)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">6. Conservação dos Dados</h2>
                <p>
                  Os seus dados são conservados pelo período necessário para cumprir as finalidades para as quais foram recolhidos, ou pelo período exigido por lei. Dados de clientes são mantidos por um mínimo de 5 anos para efeitos fiscais e contabilísticos.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">7. Os Seus Direitos</h2>
                <p className="mb-2">Tem direito a:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li><strong>Acesso:</strong> solicitar uma cópia dos seus dados pessoais</li>
                  <li><strong>Retificação:</strong> corrigir dados incorretos ou incompletos</li>
                  <li><strong>Eliminação:</strong> solicitar a eliminação dos seus dados (sujeito a obrigações legais)</li>
                  <li><strong>Oposição:</strong> opor-se ao tratamento para fins de marketing</li>
                  <li><strong>Portabilidade:</strong> receber os seus dados num formato estruturado</li>
                </ul>
                <p className="mt-2">Para exercer estes direitos, contacte-nos em <strong>info@transmilde.ao</strong>.</p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">8. Cookies</h2>
                <p>
                  O nosso website utiliza cookies técnicos essenciais para o funcionamento do site. Não utilizamos cookies de rastreamento de terceiros para publicidade. Pode configurar o seu browser para recusar cookies, mas isso pode afetar a funcionalidade do site.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">9. Segurança dos Dados</h2>
                <p>
                  Implementamos medidas técnicas e organizacionais adequadas para proteger os seus dados contra acesso não autorizado, perda ou destruição. Os dados são transmitidos de forma segura através de ligações encriptadas (HTTPS).
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">10. Alterações à Política de Privacidade</h2>
                <p>
                  Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos os utilizadores sobre alterações significativas através do website ou por email. Recomendamos que consulte esta página regularmente.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-gray-900 mb-3">11. Contactos</h2>
                <p>Para questões sobre privacidade e proteção de dados:</p>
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


import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SeoHead, { SITE_URL } from '../../components/feature/SeoHead';

export default function ContactosPage() {
  const contactosJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contactos`,
    'url': `${SITE_URL}/contactos`,
    'name': 'Contactos – Transmilde Luanda | Equipamentos Informáticos Angola',
    'description': 'Entre em contacto com a Transmilde em Luanda, Kilamba, Angola. Telefone, WhatsApp, email e localização. Atendimento de segunda a sexta das 8h às 18h.',
    'isPartOf': { '@id': `${SITE_URL}/#website` },
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': `${SITE_URL}/` },
        { '@type': 'ListItem', 'position': 2, 'name': 'Contactos', 'item': `${SITE_URL}/contactos` }
      ]
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title="Contactos – Transmilde Luanda | Equipamentos Informáticos Angola"
        description="Entre em contacto com a Transmilde em Luanda, Kilamba, Angola. Telefone +244 930 649 990, WhatsApp, email info@transmilde.ao. Atendimento de segunda a sexta das 8h às 18h."
        keywords="contactos Transmilde, telefone informática Luanda, WhatsApp Angola, morada Kilamba Belas, suporte equipamentos informáticos"
        canonical={`${SITE_URL}/contactos`}
        jsonLd={contactosJsonLd}
      />
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Contacte-nos</h1>
            <p className="text-gray-600 text-base">Estamos aqui para ajudar. Entre em contacto connosco!</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Informações de Contacto</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#1e3a8a] text-white rounded-lg flex-shrink-0">
                    <i className="ri-map-pin-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 text-base">Morada</h3>
                    <p className="text-gray-600 text-sm">Luanda – Belas – Kilamba<br />Angola</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#1e3a8a] text-white rounded-lg flex-shrink-0">
                    <i className="ri-phone-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 text-base">Telefone / WhatsApp</h3>
                    <a href="https://wa.me/244930649990" className="text-[#1e3a8a] hover:underline text-sm cursor-pointer">
                      +244 930 649 990
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#1e3a8a] text-white rounded-lg flex-shrink-0">
                    <i className="ri-mail-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 text-base">Email</h3>
                    <a href="mailto:info@transmilde.ao" className="text-[#1e3a8a] hover:underline text-sm cursor-pointer">
                      info@transmilde.ao
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#1e3a8a] text-white rounded-lg flex-shrink-0">
                    <i className="ri-time-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 text-base">Horário de Atendimento</h3>
                    <p className="text-gray-600 text-sm">
                      Segunda a Sexta: 8:00 - 18:00<br />
                      Sábado: 9:00 - 13:00<br />
                      Domingo: Fechado
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t">
                <h3 className="font-semibold text-gray-900 mb-4 text-base">Siga-nos</h3>
                <div className="flex gap-3">
                  <a
                    href="https://wa.me/244930649990"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="w-10 h-10 flex items-center justify-center bg-[#25D366] text-white rounded-full hover:bg-[#20BA5A] transition-colors cursor-pointer"
                  >
                    <i className="ri-whatsapp-line text-lg"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Localização</h2>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31617.89!2d13.2894!3d-8.9094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f3d5e5e5e5e5%3A0x5e5e5e5e5e5e5e5e!2sKilamba%2C%20Luanda%2C%20Angola!5e0!3m2!1spt-PT!2spt!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Transmilde – Kilamba, Luanda, Angola"
                  aria-label="Mapa de localização da Transmilde em Kilamba, Luanda, Angola"
                ></iframe>
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Como Chegar</h3>
                <p className="text-sm text-gray-700">
                  Estamos localizados em Kilamba, Belas, Luanda. Fácil acesso por transporte público e privado.
                  Estacionamento disponível no local.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] rounded-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Precisa de Ajuda Imediata?</h2>
            <p className="mb-6 text-gray-100">
              Entre em contacto connosco via WhatsApp para atendimento rápido
            </p>
            <a
              href="https://wa.me/244930649990"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#20BA5A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-whatsapp-line text-xl"></i>
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

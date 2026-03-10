import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SeoHead, { SITE_URL } from '../../components/feature/SeoHead';

export default function SobrePage() {
  const stats = [
    { value: '10+', label: 'Anos de Experiência' },
    { value: '5.000+', label: 'Clientes Satisfeitos' },
    { value: '2.000+', label: 'Produtos Disponíveis' },
    { value: '50+', label: 'Marcas Parceiras' },
  ];

  const team = [
    {
      name: 'Carlos Mendes',
      role: 'Director Geral',
      image: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20business%20executive%20portrait%20wearing%20suit%20and%20tie%2C%20clean%20white%20studio%20background%2C%20confident%20smile%2C%20corporate%20headshot%2C%20high%20quality%20photography%2C%20sharp%20focus%2C%20natural%20lighting&width=300&height=300&seq=sobre_team1&orientation=squarish',
    },
    {
      name: 'Ana Ferreira',
      role: 'Directora Comercial',
      image: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20business%20executive%20portrait%20wearing%20formal%20attire%2C%20clean%20white%20studio%20background%2C%20confident%20smile%2C%20corporate%20headshot%2C%20high%20quality%20photography%2C%20sharp%20focus%2C%20natural%20lighting&width=300&height=300&seq=sobre_team2&orientation=squarish',
    },
    {
      name: 'João Silva',
      role: 'Responsável Técnico',
      image: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20IT%20technician%20portrait%20wearing%20smart%20casual%20shirt%2C%20clean%20white%20studio%20background%2C%20friendly%20smile%2C%20corporate%20headshot%2C%20high%20quality%20photography%2C%20sharp%20focus%2C%20natural%20lighting&width=300&height=300&seq=sobre_team3&orientation=squarish',
    },
    {
      name: 'Maria Costa',
      role: 'Gestora de Clientes',
      image: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20customer%20service%20manager%20portrait%20wearing%20formal%20blouse%2C%20clean%20white%20studio%20background%2C%20warm%20smile%2C%20corporate%20headshot%2C%20high%20quality%20photography%2C%20sharp%20focus%2C%20natural%20lighting&width=300&height=300&seq=sobre_team4&orientation=squarish',
    },
  ];

  const values = [
    {
      icon: 'ri-shield-check-line',
      title: 'Qualidade',
      description: 'Trabalhamos apenas com marcas reconhecidas e produtos originais, garantindo a melhor qualidade para os nossos clientes.',
    },
    {
      icon: 'ri-handshake-line',
      title: 'Confiança',
      description: 'Construímos relações duradouras com os nossos clientes baseadas na transparência, honestidade e compromisso.',
    },
    {
      icon: 'ri-customer-service-2-line',
      title: 'Serviço',
      description: 'O nosso suporte dedicado está sempre disponível para ajudar antes, durante e após a compra.',
    },
    {
      icon: 'ri-lightbulb-line',
      title: 'Inovação',
      description: 'Acompanhamos as últimas tendências tecnológicas para oferecer sempre as soluções mais modernas e eficientes.',
    },
  ];

  const sobreJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/sobre`,
    'url': `${SITE_URL}/sobre`,
    'name': 'Sobre a Transmilde – Empresa de Equipamentos Informáticos em Luanda, Angola',
    'description': 'Conheça a Transmilde, empresa angolana especializada em equipamentos informáticos e consumíveis de escritório em Luanda, Kilamba e Belas desde 2014.',
    'isPartOf': { '@id': `${SITE_URL}/#website` },
    'about': { '@id': `${SITE_URL}/#organization` },
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': `${SITE_URL}/` },
        { '@type': 'ListItem', 'position': 2, 'name': 'Sobre', 'item': `${SITE_URL}/sobre` }
      ]
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title="Sobre a Transmilde – Empresa de Equipamentos Informáticos em Luanda, Angola"
        description="Conheça a Transmilde, empresa angolana especializada em equipamentos informáticos e consumíveis de escritório em Luanda, Kilamba e Belas desde 2014. Mais de 10 anos a servir Angola."
        keywords="sobre Transmilde, empresa informática Luanda, equipamentos informáticos Angola, história Transmilde, Kilamba Belas"
        canonical={`${SITE_URL}/sobre`}
        jsonLd={sobreJsonLd}
      />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-[#1e3a8a] text-white py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://readdy.ai/api/search-image?query=modern%20technology%20office%20interior%20in%20Angola%20Luanda%2C%20computers%20and%20IT%20equipment%20on%20desks%2C%20professional%20workspace%2C%20warm%20ambient%20lighting%2C%20clean%20minimalist%20design%2C%20wide%20angle%20shot%2C%20high%20quality%20photography&width=1440&height=500&seq=sobre_hero&orientation=landscape"
              alt="Transmilde escritório"
              className="w-full h-full object-cover object-top opacity-20"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a]/60 via-[#1e3a8a]/40 to-[#1e3a8a]/60"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-200 mb-3">Quem Somos</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Sobre a Transmilde</h1>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Somos uma empresa angolana especializada em equipamentos informáticos e consumíveis de escritório, comprometida em oferecer as melhores soluções tecnológicas em Luanda.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white py-12 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl font-bold text-[#1e3a8a] mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* História */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-[#1e3a8a] mb-3">A Nossa História</p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Mais de uma década a servir Angola
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  A Transmilde nasceu com a missão de democratizar o acesso a tecnologia de qualidade em Angola. Desde a nossa fundação, temos crescido continuamente, tornando-nos uma referência no mercado de equipamentos informáticos em Luanda.
                </p>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Localizada no Kilamba, Belas, a nossa loja física e plataforma online permitem que empresas e particulares encontrem tudo o que precisam em termos de tecnologia — desde notebooks e impressoras a consumíveis e periféricos.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Trabalhamos com as marcas mais reconhecidas do mercado mundial, como HP, Lenovo, Dell, Canon, Epson e muitas outras, garantindo sempre produtos originais com garantia.
                </p>
                <Link
                  to="/contactos"
                  className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1e40af] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-mail-send-line"></i>
                  Fale Connosco
                </Link>
              </div>
              <div className="relative">
                <div className="w-full h-96 rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://readdy.ai/api/search-image?query=modern%20computer%20and%20IT%20equipment%20store%20interior%20in%20Angola%2C%20shelves%20with%20laptops%20printers%20and%20accessories%2C%20bright%20clean%20retail%20space%2C%20professional%20display%2C%20warm%20lighting%2C%20high%20quality%20photography&width=700&height=500&seq=sobre_loja&orientation=landscape"
                    alt="Loja Transmilde"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-[#1e3a8a] text-white p-6 rounded-xl shadow-lg">
                  <p className="text-3xl font-bold">2014</p>
                  <p className="text-sm text-blue-200">Ano de Fundação</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#1e3a8a] mb-3">O Que Nos Move</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Os Nossos Valores</h2>
              <p className="text-gray-500 max-w-xl mx-auto">Princípios que guiam cada decisão e cada interação com os nossos clientes.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.title} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#1e3a8a]/10 text-[#1e3a8a] rounded-lg mb-4">
                    <i className={`${value.icon} text-2xl`}></i>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-base">{value.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Equipa */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#1e3a8a] mb-3">As Pessoas</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">A Nossa Equipa</h2>
              <p className="text-gray-500 max-w-xl mx-auto">Profissionais dedicados a oferecer a melhor experiência de compra e suporte técnico.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <div key={member.name} className="text-center group">
                  <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-4 shadow-md group-hover:shadow-lg transition-shadow">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base">{member.name}</h3>
                  <p className="text-sm text-[#1e3a8a] font-medium mt-1">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#1e3a8a] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Pronto para começar?</h2>
            <p className="text-gray-200 mb-8 max-w-xl mx-auto">
              Explore o nosso catálogo ou entre em contacto connosco para uma proposta personalizada para a sua empresa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/loja"
                className="bg-white text-[#1e3a8a] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Ver Produtos
              </Link>
              <Link
                to="/contactos"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                Contactar
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

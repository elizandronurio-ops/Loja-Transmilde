import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SeoHead, { SITE_URL } from '../../components/feature/SeoHead';
import { mockProducts, mockCategories } from '../../mocks/products';

export default function HomePage() {
  const featuredProducts = mockProducts.filter(p => p.featured);
  const promotionalProducts = mockProducts.filter(p => p.promotion);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      'url': `${SITE_URL}/`,
      'name': 'Transmilde Luanda – Equipamentos Informáticos e Consumíveis de Escritório Angola',
      'description': 'Transmilde em Luanda, Kilamba e Belas oferece equipamentos informáticos, notebooks, impressoras, monitores, periféricos e consumíveis de escritório em Angola.',
      'isPartOf': { '@id': `${SITE_URL}/#website` },
      'about': { '@id': `${SITE_URL}/#organization` },
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': `${SITE_URL}/` }
        ]
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      'name': 'Categorias de Equipamentos Informáticos – Transmilde',
      'description': 'Categorias de produtos informáticos e consumíveis de escritório disponíveis na Transmilde, Luanda.',
      'url': `${SITE_URL}/loja`,
      'numberOfItems': mockCategories.length,
      'itemListElement': mockCategories.slice(0, 6).map((cat, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'name': cat.name,
        'url': `${SITE_URL}/loja?category=${cat.slug}`
      }))
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title="Transmilde Luanda – Equipamentos Informáticos e Consumíveis de Escritório Angola"
        description="Transmilde em Luanda, Kilamba e Belas oferece equipamentos informáticos, notebooks, impressoras, monitores, periféricos e consumíveis de escritório em Angola. Marcas Dell, HP, Logitech, LG. Preços com IVA incluído."
        keywords="equipamentos informáticos Luanda, consumíveis escritório Angola, notebooks Kilamba, impressoras Angola, periféricos informáticos Luanda"
        canonical={`${SITE_URL}/`}
        jsonLd={homeJsonLd}
      />
      <Header />

      <main className="flex-1">
        <section className="relative bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Equipamentos Informáticos e Consumíveis de Escritório
              </h1>
              <p className="text-lg md:text-xl text-gray-100 mb-8">
                As melhores marcas em tecnologia para o seu negócio em Luanda, Angola
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/loja"
                  className="bg-white text-[#1e3a8a] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center cursor-pointer whitespace-nowrap"
                >
                  Ver Produtos
                </Link>
                <Link
                  to="/contactos"
                  className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors text-center cursor-pointer whitespace-nowrap"
                >
                  Fale Connosco
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Categorias em Destaque</h2>
              <p className="text-gray-600 text-base">Explore nossa ampla gama de produtos</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCategories.slice(0, 6).map((category) => (
                <Link
                  key={category.id}
                  to={`/loja?category=${category.slug}`}
                  className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
                    <div className="p-6 w-full">
                      <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                      <p className="text-sm text-gray-200">{category.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {promotionalProducts.length > 0 && (
          <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <i className="ri-fire-line"></i>
                  <span>PROMOÇÕES</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ofertas Especiais</h2>
                <p className="text-gray-600 text-base">Aproveite os melhores preços</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {promotionalProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="relative">
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        -{Math.round((1 - (product.promotionalPrice! / product.price)) * 100)}%
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2">{product.name}</h3>
                      <div className="mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-red-600">{formatPrice(product.promotionalPrice!)}</span>
                          <span className="text-sm text-gray-500 line-through">{formatPrice(product.price)}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">IVA incluído</p>
                      </div>
                      <Link
                        to={`/produto/${product.slug}`}
                        className="block w-full bg-[#1e3a8a] text-white text-center py-2 rounded-lg hover:bg-[#1e40af] transition-colors text-sm font-medium cursor-pointer whitespace-nowrap"
                      >
                        Ver Detalhes
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Produtos em Destaque</h2>
              <p className="text-gray-600 text-base">Seleção especial para você</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-500 mb-1">{product.brand}</p>
                    <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2">{product.name}</h3>
                    <div className="mb-3">
                      <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>
                      <p className="text-xs text-gray-500 mt-1">IVA incluído</p>
                    </div>
                    <Link
                      to={`/produto/${product.slug}`}
                      className="block w-full bg-[#1e3a8a] text-white text-center py-2 rounded-lg hover:bg-[#1e40af] transition-colors text-sm font-medium cursor-pointer whitespace-nowrap"
                    >
                      Ver Detalhes
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                to="/loja"
                className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                Ver Todos os Produtos
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-[#1e3a8a] text-white rounded-full mx-auto mb-4">
                  <i className="ri-truck-line text-2xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-base">Entrega em Luanda</h3>
                <p className="text-sm text-gray-600">Entregamos em toda a região de Luanda</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-[#1e3a8a] text-white rounded-full mx-auto mb-4">
                  <i className="ri-shield-check-line text-2xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-base">Produtos Originais</h3>
                <p className="text-sm text-gray-600">Garantia de autenticidade em todos os produtos</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-[#1e3a8a] text-white rounded-full mx-auto mb-4">
                  <i className="ri-customer-service-2-line text-2xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-base">Suporte Dedicado</h3>
                <p className="text-sm text-gray-600">Atendimento via WhatsApp e email</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SeoHead, { SITE_URL } from '../../components/feature/SeoHead';
import { mockProducts, mockCategories, mockBrands } from '../../mocks/products';

export default function LojaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [inStock, setInStock] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    let filtered = [...mockProducts];

    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.ean.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (selectedBrand) {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    filtered = filtered.filter(p => {
      const price = p.promotionalPrice || p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    if (inStock) {
      filtered = filtered.filter(p => p.availability_status !== 'unavailable');
    }

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => (a.promotionalPrice || a.price) - (b.promotionalPrice || b.price));
        break;
      case 'price-desc':
        filtered.sort((a, b) => (b.promotionalPrice || b.price) - (a.promotionalPrice || a.price));
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    setFilteredProducts(filtered);
  }, [searchParams, selectedCategory, selectedBrand, priceRange, inStock, sortBy]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange([0, 500000]);
    setInStock(false);
    setSortBy('featured');
    setSearchParams({});
  };

  const lojaJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/loja`,
    'url': `${SITE_URL}/loja`,
    'name': 'Loja – Equipamentos Informáticos e Consumíveis Angola | Transmilde',
    'description': 'Compre equipamentos informáticos, notebooks, impressoras, monitores, periféricos e consumíveis de escritório em Luanda, Angola. Marcas Dell, HP, Lenovo, Canon, Epson.',
    'isPartOf': { '@id': `${SITE_URL}/#website` },
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': `${SITE_URL}/` },
        { '@type': 'ListItem', 'position': 2, 'name': 'Loja', 'item': `${SITE_URL}/loja` }
      ]
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title="Loja – Equipamentos Informáticos e Consumíveis Angola | Transmilde"
        description="Compre equipamentos informáticos, notebooks, impressoras, monitores, periféricos e consumíveis de escritório em Luanda, Angola. Marcas Dell, HP, Lenovo, Canon, Epson. Preços com IVA incluído."
        keywords="loja informática Luanda, comprar notebook Angola, impressoras Luanda, consumíveis escritório Angola, periféricos informáticos Kilamba"
        canonical={`${SITE_URL}/loja`}
        jsonLd={lojaJsonLd}
      />
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <h1 className="text-3xl font-bold text-gray-900">Loja</h1>
            <p className="text-sm text-gray-600 mt-2">{filteredProducts.length} produtos encontrados</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold text-gray-900 text-base">Filtros</h2>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[#1e3a8a] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Limpar
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3 text-sm">Categoria</h3>
                    <div className="space-y-2">
                      {mockCategories.map((cat) => (
                        <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="category"
                            checked={selectedCategory === cat.slug}
                            onChange={() => setSelectedCategory(cat.slug)}
                            className="w-4 h-4 text-[#1e3a8a] cursor-pointer"
                          />
                          <span className="text-sm text-gray-700">{cat.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-medium text-gray-900 mb-3 text-sm">Marca</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {mockBrands.map((brand) => (
                        <label key={brand} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="brand"
                            checked={selectedBrand === brand}
                            onChange={() => setSelectedBrand(brand)}
                            className="w-4 h-4 text-[#1e3a8a] cursor-pointer"
                          />
                          <span className="text-sm text-gray-700">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-medium text-gray-900 mb-3 text-sm">Preço</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-600">De:</span>
                        <span className="font-medium">{formatPrice(priceRange[0])}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="500000"
                        step="10000"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-full cursor-pointer"
                      />
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-600">Até:</span>
                        <span className="font-medium">{formatPrice(priceRange[1])}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="500000"
                        step="10000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={inStock}
                        onChange={(e) => setInStock(e.target.checked)}
                        className="w-4 h-4 text-[#1e3a8a] cursor-pointer"
                      />
                      <span className="text-sm text-gray-700">Apenas disponíveis</span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>

            <div className="flex-1">
              <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Ordenar por:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] cursor-pointer"
                  >
                    <option value="featured">Destaque</option>
                    <option value="name">Nome</option>
                    <option value="price-asc">Menor Preço</option>
                    <option value="price-desc">Maior Preço</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                  <i className="ri-search-line text-5xl text-gray-300 mb-4"></i>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhum produto encontrado</h3>
                  <p className="text-gray-600 mb-6">Tente ajustar os filtros ou fazer uma nova pesquisa</p>
                  <button
                    onClick={clearFilters}
                    className="bg-[#1e3a8a] text-white px-6 py-2 rounded-lg hover:bg-[#1e40af] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Limpar Filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                      <div className="relative">
                        <div className="aspect-square overflow-hidden">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        {product.promotion && product.promotionalPrice && (
                          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                            -{Math.round((1 - (product.promotionalPrice / product.price)) * 100)}%
                          </div>
                        )}
                        {product.availability_status === 'on_request' && (
                          <div className="absolute top-3 left-3 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            Sob encomenda
                          </div>
                        )}
                        {product.availability_status === 'unavailable' && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm">
                              Indisponível
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-gray-500 mb-1">{product.brand}</p>
                        <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2 min-h-[2.5rem]">
                          {product.name}
                        </h3>
                        <div className="mb-3">
                          {product.promotionalPrice ? (
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-red-600">{formatPrice(product.promotionalPrice)}</span>
                              <span className="text-sm text-gray-500 line-through">{formatPrice(product.price)}</span>
                            </div>
                          ) : (
                            <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>
                          )}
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
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
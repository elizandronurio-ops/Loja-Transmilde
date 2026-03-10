
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SeoHead, { SITE_URL } from '../../components/feature/SeoHead';
import { mockProducts } from '../../mocks/products';
import { addToCart } from '../../mocks/cart';

export default function ProdutoPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(mockProducts.find(p => p.slug === slug));
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const foundProduct = mockProducts.find(p => p.slug === slug);
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedImage(0);
      setQuantity(1);
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Produto não encontrado</h1>
            <Link to="/loja" className="text-[#1e3a8a] hover:underline cursor-pointer">
              Voltar para a loja
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.promotionalPrice || product.price,
      image: product.images[0],
      sku: product.sku
    }, quantity);
    window.dispatchEvent(new Event('cartUpdated'));
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleBuyWhatsApp = () => {
    const price = product.promotionalPrice || product.price;
    let message = `Olá! Gostaria de comprar:\n\n*${product.name}*\nSKU: ${product.sku}\nQuantidade: ${quantity}\nPreço unitário: ${formatPrice(price)}\nTotal: ${formatPrice(price * quantity)}`;
    if (product.availability_status === 'on_request') {
      message += `\n\n⚠️ *Produto sob encomenda — prazo a confirmar*`;
    }
    message += `\n\nPode me ajudar com o pedido?`;
    const whatsappUrl = `https://wa.me/244930649990?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const displayPrice = product.promotionalPrice || product.price;

  const availabilityMap: Record<string, string> = {
    available: 'https://schema.org/InStock',
    on_request: 'https://schema.org/PreOrder',
    unavailable: 'https://schema.org/OutOfStock',
  };

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': product.name,
    'description': product.description,
    'image': product.images,
    'sku': product.sku,
    'gtin13': product.ean,
    'brand': {
      '@type': 'Brand',
      'name': product.brand
    },
    'offers': {
      '@type': 'Offer',
      'url': `${SITE_URL}/produto/${product.slug}`,
      'priceCurrency': 'AOA',
      'price': displayPrice,
      'priceValidUntil': new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
      'availability': availabilityMap[product.availability_status] || 'https://schema.org/OutOfStock',
      'seller': {
        '@type': 'Organization',
        'name': 'Transmilde',
        '@id': `${SITE_URL}/#organization`
      }
    },
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': `${SITE_URL}/` },
        { '@type': 'ListItem', 'position': 2, 'name': 'Loja', 'item': `${SITE_URL}/loja` },
        { '@type': 'ListItem', 'position': 3, 'name': product.categoryName, 'item': `${SITE_URL}/loja?category=${product.category}` },
        { '@type': 'ListItem', 'position': 4, 'name': product.name, 'item': `${SITE_URL}/produto/${product.slug}` }
      ]
    }
  };

  const getAvailabilityBadge = () => {
    switch (product.availability_status) {
      case 'available':
        return (
          <div className="flex items-center gap-2 text-green-600">
            <i className="ri-checkbox-circle-fill"></i>
            <span className="text-sm font-medium">Disponível</span>
          </div>
        );
      case 'on_request':
        return (
          <div className="flex items-center gap-2 text-amber-600">
            <i className="ri-time-line"></i>
            <span className="text-sm font-medium">Sob encomenda</span>
          </div>
        );
      case 'unavailable':
        return (
          <div className="flex items-center gap-2 text-red-600">
            <i className="ri-close-circle-fill"></i>
            <span className="text-sm font-medium">Indisponível</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title={`${product.name} – ${product.brand} | Transmilde Luanda`}
        description={`Compre ${product.name} da marca ${product.brand} em Luanda, Angola. ${product.description?.slice(0, 100) || ''} Preço com IVA incluído. Entrega em Luanda.`}
        keywords={`${product.name}, ${product.brand}, ${product.categoryName}, equipamentos informáticos Luanda, Angola`}
        canonical={`${SITE_URL}/produto/${product.slug}`}
        ogType="product"
        ogImage={product.images[0]}
        jsonLd={productJsonLd}
      />
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
            <Link to="/" className="hover:text-[#1e3a8a] cursor-pointer">Início</Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link to="/loja" className="hover:text-[#1e3a8a] cursor-pointer">Loja</Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link to={`/loja?category=${product.category}`} className="hover:text-[#1e3a8a] cursor-pointer">
              {product.categoryName}
            </Link>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-gray-900">{product.name}</span>
          </nav>

          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-8">
              <div>
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={product.images[selectedImage]}
                    alt={product.name}
                    title={`${product.name} – ${product.brand}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImage(idx)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                          selectedImage === idx ? 'border-[#1e3a8a]' : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="mb-4">
                  <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                    {product.brand}
                  </span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm text-gray-600">SKU: {product.sku}</span>
                  <span className="text-sm text-gray-600">EAN: {product.ean}</span>
                </div>

                <div className="mb-6">
                  {product.promotionalPrice ? (
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl font-bold text-red-600">{formatPrice(product.promotionalPrice)}</span>
                        <span className="text-xl text-gray-500 line-through">{formatPrice(product.price)}</span>
                        <span className="bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
                          -{Math.round((1 - (product.promotionalPrice / product.price)) * 100)}%
                        </span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900">{formatPrice(product.price)}</span>
                  )}
                  <p className="text-sm text-gray-600 mt-1">IVA incluído</p>
                </div>

                <div className="mb-6">
                  {getAvailabilityBadge()}
                  {product.availability_status === 'on_request' && (
                    <p className="text-xs text-gray-600 mt-2">Prazo de entrega a confirmar após pedido</p>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantidade</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-subtract-line"></i>
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                      className="w-20 text-center border border-gray-300 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-add-line"></i>
                    </button>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.availability_status === 'unavailable'}
                    className="w-full bg-[#1e3a8a] text-white py-3 rounded-lg font-semibold hover:bg-[#1e40af] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-shopping-cart-line mr-2"></i>
                    Adicionar ao Carrinho
                  </button>
                  <button
                    onClick={handleBuyWhatsApp}
                    disabled={product.availability_status === 'unavailable'}
                    className="w-full bg-[#25D366] text-white py-3 rounded-lg font-semibold hover:bg-[#20BA5A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-whatsapp-line mr-2"></i>
                    Comprar via WhatsApp
                  </button>
                </div>

                {showSuccess && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">
                    <div className="flex items-center gap-2">
                      <i className="ri-checkbox-circle-fill"></i>
                      <span className="text-sm font-medium">Produto adicionado ao carrinho!</span>
                    </div>
                  </div>
                )}

                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-3 text-base">Descrição</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
                </div>
              </div>
            </div>

            <div className="border-t p-6 lg:p-8">
              <h3 className="font-semibold text-gray-900 mb-4 text-lg">Especificações Técnicas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex border-b border-gray-200 pb-3">
                    <span className="text-sm font-medium text-gray-700 w-1/2">{key}</span>
                    <span className="text-sm text-gray-900 w-1/2">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Produtos Relacionados</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <div key={relatedProduct.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={relatedProduct.images[0]}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gray-500 mb-1">{relatedProduct.brand}</p>
                      <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2">{relatedProduct.name}</h3>
                      <div className="mb-3">
                        <span className="text-lg font-bold text-gray-900">
                          {formatPrice(relatedProduct.promotionalPrice || relatedProduct.price)}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">IVA incluído</p>
                      </div>
                      <Link
                        to={`/produto/${relatedProduct.slug}`}
                        className="block w-full bg-[#1e3a8a] text-white text-center py-2 rounded-lg hover:bg-[#1e40af] transition-colors text-sm font-medium cursor-pointer whitespace-nowrap"
                      >
                        Ver Detalhes
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

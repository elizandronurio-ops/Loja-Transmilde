import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCartCount } from '../../mocks/cart';
import { useCustomerAuth } from '../../contexts/CustomerAuthContext';

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { customer, signOut } = useCustomerAuth();

  useEffect(() => {
    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);

  const updateCartCount = () => {
    setCartCount(getCartCount());
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/loja?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      setAccountMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Erro ao sair:', error);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="bg-[#1e3a8a] text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a href="mailto:info@transmilde.ao" className="flex items-center gap-2 hover:text-gray-200 transition-colors">
                <i className="ri-mail-line"></i>
                <span className="hidden sm:inline">info@transmilde.ao</span>
              </a>
              <a href="https://wa.me/244930649990" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gray-200 transition-colors">
                <i className="ri-whatsapp-line"></i>
                <span className="hidden sm:inline">+244 930 649 990</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <i className="ri-map-pin-line"></i>
                <span className="hidden md:inline">Luanda – Belas – Kilamba</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex-shrink-0">
            <img 
              src="https://static.readdy.ai/image/aaa98eaa33854b7082166174e499e48f/7e0f403d90fe78e1608d1891704ee3d5.png" 
              alt="Transmilde" 
              className="h-12 w-auto object-contain"
            />
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar por nome, SKU, EAN ou marca..."
                className="w-full px-4 py-2.5 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1e3a8a] text-white px-4 py-1.5 rounded-md hover:bg-[#1e40af] transition-colors whitespace-nowrap"
              >
                <i className="ri-search-line"></i>
              </button>
            </div>
          </form>

          <div className="flex items-center gap-4">
            {customer ? (
              <div className="relative">
                <button
                  onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                  className="flex items-center gap-2 text-gray-700 hover:text-[#1e3a8a] transition-colors cursor-pointer"
                >
                  <i className="ri-user-line text-2xl"></i>
                  <span className="hidden lg:inline text-sm">{customer.name.split(' ')[0]}</span>
                  <i className={`ri-arrow-down-s-line text-lg transition-transform ${accountMenuOpen ? 'rotate-180' : ''}`}></i>
                </button>
                {accountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <Link
                      to="/conta"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <i className="ri-user-settings-line"></i>
                      <span>A minha conta</span>
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <i className="ri-logout-box-line"></i>
                      <span>Sair</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 text-gray-700 hover:text-[#1e3a8a] transition-colors cursor-pointer"
              >
                <i className="ri-user-line text-2xl"></i>
                <span className="hidden lg:inline text-sm">Entrar</span>
              </Link>
            )}

            <Link
              to="/carrinho"
              className="relative flex items-center gap-2 text-gray-700 hover:text-[#1e3a8a] transition-colors cursor-pointer"
            >
              <i className="ri-shopping-cart-line text-2xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
              <span className="hidden lg:inline text-sm">Carrinho</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-[#1e3a8a] cursor-pointer"
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
            </button>
          </div>
        </div>

        <form onSubmit={handleSearch} className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar produtos..."
              className="w-full px-4 py-2 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1e3a8a] text-white px-3 py-1 rounded-md whitespace-nowrap"
            >
              <i className="ri-search-line"></i>
            </button>
          </div>
        </form>
      </div>

      <nav className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:flex md:items-center md:justify-center py-3`}>
            <div className="flex flex-col md:flex-row md:items-center md:gap-8 space-y-2 md:space-y-0">
              <Link to="/" className="text-gray-700 hover:text-[#1e3a8a] transition-colors text-sm font-medium cursor-pointer">
                Início
              </Link>
              <Link to="/loja" className="text-gray-700 hover:text-[#1e3a8a] transition-colors text-sm font-medium cursor-pointer">
                Loja
              </Link>
              <Link to="/loja?category=notebooks" className="text-gray-700 hover:text-[#1e3a8a] transition-colors text-sm font-medium cursor-pointer">
                Notebooks
              </Link>
              <Link to="/loja?category=impressoras" className="text-gray-700 hover:text-[#1e3a8a] transition-colors text-sm font-medium cursor-pointer">
                Impressoras
              </Link>
              <Link to="/loja?category=perifericos" className="text-gray-700 hover:text-[#1e3a8a] transition-colors text-sm font-medium cursor-pointer">
                Periféricos
              </Link>
              <Link to="/loja?category=consumiveis" className="text-gray-700 hover:text-[#1e3a8a] transition-colors text-sm font-medium cursor-pointer">
                Consumíveis
              </Link>
              <Link to="/contactos" className="text-gray-700 hover:text-[#1e3a8a] transition-colors text-sm font-medium cursor-pointer">
                Contactos
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
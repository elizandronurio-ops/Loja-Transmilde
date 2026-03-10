import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function Footer() {
  return (
    <>
      <ScrollToTop />
      <footer className="bg-[#1e3a8a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <img 
                src="https://static.readdy.ai/image/aaa98eaa33854b7082166174e499e48f/89fa5e58db3fe86e35c9f4259970010e.png" 
                alt="Transmilde" 
                className="h-14 w-auto object-contain mb-4"
              />
              <p className="text-sm text-gray-300 mb-4">
                Equipamentos informáticos e consumíveis de escritório em Luanda, Angola.
              </p>
              <div className="flex gap-3">
                <a href="https://wa.me/244930649990" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer">
                  <i className="ri-whatsapp-line text-lg"></i>
                </a>
                <a href="mailto:info@transmilde.ao" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer">
                  <i className="ri-mail-line text-lg"></i>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-4">Categorias</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/loja?category=notebooks" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Notebooks
                  </Link>
                </li>
                <li>
                  <Link to="/loja?category=impressoras" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Impressoras
                  </Link>
                </li>
                <li>
                  <Link to="/loja?category=monitores" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Monitores
                  </Link>
                </li>
                <li>
                  <Link to="/loja?category=perifericos" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Periféricos
                  </Link>
                </li>
                <li>
                  <Link to="/loja?category=consumiveis" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Consumíveis
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-4">Informações</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/sobre" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Sobre Nós
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/contactos" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Contactos
                  </Link>
                </li>
                <li>
                  <Link to="/termos" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Termos e Condições
                  </Link>
                </li>
                <li>
                  <Link to="/privacidade" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    Política de Privacidade
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-4">Contacto</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <i className="ri-map-pin-line mt-0.5 flex-shrink-0"></i>
                  <span>Luanda – Belas – Kilamba, Angola</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="ri-phone-line flex-shrink-0"></i>
                  <a href="https://wa.me/244930649990" className="hover:text-white transition-colors cursor-pointer">
                    +244 930 649 990
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <i className="ri-mail-line flex-shrink-0"></i>
                  <a href="mailto:info@transmilde.ao" className="hover:text-white transition-colors cursor-pointer">
                    info@transmilde.ao
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-300">
            <p>&copy; {new Date().getFullYear()} Transmilde. Todos os direitos reservados. Preços incluem IVA.</p>
          </div>
        </div>

        <a
          href="https://wa.me/244930649990"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 w-14 h-14 flex items-center justify-center bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20BA5A] transition-all hover:scale-110 z-50 cursor-pointer"
          aria-label="WhatsApp"
        >
          <i className="ri-whatsapp-line text-2xl"></i>
        </a>
      </footer>
    </>
  );
}
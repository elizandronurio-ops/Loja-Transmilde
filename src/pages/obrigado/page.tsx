import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

export default function ObrigadoPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state;

  useEffect(() => {
    if (!orderData) {
      navigate('/');
    }
  }, [orderData, navigate]);

  if (!orderData) {
    return null;
  }

  const { orderNumber, customerName, total, whatsappUrl, emailSent } = orderData;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50 flex items-center justify-center py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="w-20 h-20 flex items-center justify-center bg-green-100 text-green-600 rounded-full mx-auto mb-6">
              <i className="ri-checkbox-circle-fill text-4xl"></i>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">Pedido Confirmado!</h1>
            <p className="text-gray-600 mb-8">
              Obrigado, <strong>{customerName}</strong>! O seu pedido foi recebido com sucesso.
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-left">
                  <p className="text-gray-600 mb-1">Número do Pedido</p>
                  <p className="font-semibold text-gray-900">{orderNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600 mb-1">Total</p>
                  <p className="font-semibold text-gray-900 text-lg">{total}</p>
                </div>
              </div>
            </div>

            {/* Aviso se email não foi enviado */}
            {!emailSent && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <i className="ri-alert-line text-amber-600 text-xl"></i>
                  <div className="text-left flex-1">
                    <p className="text-sm font-semibold text-amber-900 mb-1">
                      Email não enviado
                    </p>
                    <p className="text-xs text-amber-700">
                      O pedido foi registado, mas não conseguimos enviar o email de confirmação. Por favor, contacte-nos via WhatsApp.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Botão WhatsApp se não abriu automaticamente */}
            {whatsappUrl && (
              <div className="mb-8">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#20BA5A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-whatsapp-line text-xl"></i>
                  Abrir WhatsApp
                </a>
                <p className="text-xs text-gray-500 mt-2">
                  Clique para contactar a nossa equipa diretamente
                </p>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-left">
              <h2 className="font-semibold text-gray-900 mb-3 text-base">Próximos Passos</h2>
              <ul className="space-y-3 text-sm text-gray-700">
                {emailSent ? (
                  <li className="flex items-start gap-3">
                    <i className="ri-mail-check-line text-blue-600 mt-0.5 flex-shrink-0"></i>
                    <span>Enviámos um email de confirmação com os detalhes do seu pedido</span>
                  </li>
                ) : (
                  <li className="flex items-start gap-3">
                    <i className="ri-mail-line text-blue-600 mt-0.5 flex-shrink-0"></i>
                    <span>Receberá um email de confirmação em breve (se não receber, contacte-nos)</span>
                  </li>
                )}
                <li className="flex items-start gap-3">
                  <i className="ri-whatsapp-line text-blue-600 mt-0.5 flex-shrink-0"></i>
                  <span>Use o botão acima para contactar diretamente via WhatsApp</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-customer-service-2-line text-blue-600 mt-0.5 flex-shrink-0"></i>
                  <span>A nossa equipa entrará em contacto em breve para confirmar os detalhes de entrega e pagamento</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <Link
                to="/loja"
                className="block w-full bg-[#1e3a8a] text-white py-3 rounded-lg font-semibold hover:bg-[#1e40af] transition-colors cursor-pointer whitespace-nowrap"
              >
                Continuar Comprando
              </Link>
              <Link
                to="/"
                className="block w-full text-[#1e3a8a] py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                Voltar ao Início
              </Link>
            </div>

            <div className="mt-8 pt-8 border-t">
              <p className="text-sm text-gray-600 mb-3">Precisa de ajuda?</p>
              <div className="flex justify-center gap-4">
                <a
                  href="https://wa.me/244930649990"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#25D366] hover:underline cursor-pointer"
                >
                  <i className="ri-whatsapp-line"></i>
                  <span className="text-sm">WhatsApp</span>
                </a>
                <a
                  href="mailto:info@transmilde.ao"
                  className="flex items-center gap-2 text-[#1e3a8a] hover:underline cursor-pointer"
                >
                  <i className="ri-mail-line"></i>
                  <span className="text-sm">Email</span>
                </a>
                <a
                  href="tel:+244930649990"
                  className="flex items-center gap-2 text-[#1e3a8a] hover:underline cursor-pointer"
                >
                  <i className="ri-phone-line"></i>
                  <span className="text-sm">Telefone</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
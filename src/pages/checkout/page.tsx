import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { getCart, getCartTotal, clearCart, CartItem } from '../../mocks/cart';
import { useCustomerAuth } from '../../contexts/CustomerAuthContext';
import { supabase } from '../../lib/supabase';

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    nif: '',
    morada: '',
    observacoes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [whatsappFallback, setWhatsappFallback] = useState<string | null>(null);
  const navigate = useNavigate();
  const { customer, signOut } = useCustomerAuth();

  useEffect(() => {
    const currentCart = getCart();
    if (currentCart.length === 0) {
      navigate('/carrinho');
    }
    setCart(currentCart);
  }, [navigate]);

  // Pré-preencher formulário com dados do cliente autenticado
  useEffect(() => {
    if (customer) {
      setFormData({
        nome: customer.name || '',
        email: customer.email || '',
        telefone: customer.phone || '',
        empresa: customer.company || '',
        nif: customer.nif || '',
        morada: customer.address || '',
        observacoes: ''
      });
    }
  }, [customer]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const total = getCartTotal();

  // Detectar produtos sob encomenda
  const hasOnRequestProducts = cart.some(item => item.availability_status === 'on_request');
  const onRequestProducts = cart.filter(item => item.availability_status === 'on_request');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setWhatsappFallback(null);

    const orderNumber = `TRM${Date.now().toString().slice(-8)}`;

    // 1. ABRIR WHATSAPP IMEDIATAMENTE (antes de qualquer await)
    const whatsappMessage = `*NOVO PEDIDO - ${orderNumber}*\n\n` +
      `*Cliente:* ${formData.nome}\n` +
      `*Telefone:* ${formData.telefone}\n` +
      `*Email:* ${formData.email}\n` +
      `${formData.empresa ? `*Empresa:* ${formData.empresa}\n` : ''}` +
      `${formData.nif ? `*NIF:* ${formData.nif}\n` : ''}` +
      `*Morada:* ${formData.morada}\n\n` +
      `*PRODUTOS:*\n` +
      cart.map(item => {
        let itemText = `• ${item.name}\n  SKU: ${item.sku}\n  Qtd: ${item.quantity} x ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}`;
        if (item.availability_status === 'on_request') {
          itemText += `\n  ⚠️ *Produto sob encomenda — prazo a confirmar*`;
        }
        return itemText;
      }).join('\n\n') +
      `\n\n*TOTAL: ${formatPrice(total)}*\n` +
      `${formData.observacoes ? `\n*Observações:* ${formData.observacoes}` : ''}\n\n` +
      `${hasOnRequestProducts ? `⚠️ *NOTA: Este pedido contém produtos sob encomenda — prazo de entrega a confirmar.*` : ''}`;

    const whatsappUrl = `https://wa.me/244930649990?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Tentar abrir WhatsApp imediatamente
    const whatsappWindow = window.open(whatsappUrl, '_blank');
    
    // Se o popup foi bloqueado, guardar URL para fallback
    if (!whatsappWindow || whatsappWindow.closed || typeof whatsappWindow.closed === 'undefined') {
      setWhatsappFallback(whatsappUrl);
    }

    let emailSent = false;
    let orderId: string | null = null;

    try {
      // 2. GRAVAR PEDIDO NA BASE DE DADOS
      const orderData = {
        order_number: orderNumber,
        customer_id: customer?.id || null,
        customer_name: formData.nome,
        email: formData.email,
        phone: formData.telefone,
        company: formData.empresa || null,
        nif: formData.nif || null,
        address: formData.morada,
        notes: formData.observacoes || null,
        total: total,
        status: 'new',
        items: cart.map(item => ({
          product_id: item.productId,
          name: item.name,
          sku: item.sku,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          availability_status: item.availability_status || 'in_stock'
        }))
      };

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .maybeSingle();

      if (orderError) {
        console.error('Erro ao gravar pedido:', orderError);
        throw new Error(`Erro ao gravar pedido: ${orderError.message}`);
      }

      console.log('Pedido gravado com sucesso:', order);
      orderId = order?.id || null;

      // 3. ENVIAR EMAIL (não bloquear se falhar)
      if (orderId) {
        try {
          const { data: sessionData } = await supabase.auth.getSession();
          const token = sessionData?.session?.access_token;

          const emailResponse = await fetch(
            `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/send-order-email`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token || import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
              },
              body: JSON.stringify({ order_id: orderId }),
            }
          );

          if (emailResponse.ok) {
            const emailResult = await emailResponse.json();
            console.log('Email enviado com sucesso:', emailResult);
            emailSent = true;
          } else {
            const errorText = await emailResponse.text();
            console.error('Erro ao enviar email:', errorText);
          }
        } catch (emailError) {
          console.error('Erro ao chamar send-order-email:', emailError);
        }
      }

      // 4. LIMPAR CARRINHO E NAVEGAR
      clearCart();
      window.dispatchEvent(new Event('cartUpdated'));
      
      navigate('/obrigado', { 
        state: { 
          orderNumber,
          customerName: formData.nome,
          total: formatPrice(total),
          items: cart,
          whatsappUrl,
          orderId,
          emailSent
        } 
      });

    } catch (err: any) {
      console.error('Erro ao processar pedido:', err);
      setError(err.message || 'Erro ao processar pedido. Por favor, tente novamente.');
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Erro ao sair:', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Finalizar Pedido</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Banner de sessão iniciada */}
              {customer ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <i className="ri-checkbox-circle-fill text-green-600 text-xl"></i>
                    <div>
                      <p className="text-sm font-semibold text-green-900">
                        Sessão iniciada como {customer.name}
                      </p>
                      <p className="text-xs text-green-700">
                        Os teus dados foram preenchidos automaticamente
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="text-sm text-green-700 hover:text-green-900 underline cursor-pointer whitespace-nowrap"
                  >
                    Sair
                  </button>
                </div>
              ) : (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <i className="ri-information-line text-blue-600 text-xl"></i>
                    <p className="text-sm text-blue-900">
                      Tens conta? <strong>Entra para preencher automaticamente</strong>
                    </p>
                  </div>
                  <Link
                    to="/login?redirect=/checkout"
                    className="text-sm text-blue-700 hover:text-blue-900 font-medium underline cursor-pointer whitespace-nowrap"
                  >
                    Entrar
                  </Link>
                </div>
              )}

              {/* Erro */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <i className="ri-error-warning-fill text-red-600 text-xl"></i>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-red-900 mb-1">Erro ao processar pedido</p>
                      <p className="text-xs text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Fallback WhatsApp */}
              {whatsappFallback && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <i className="ri-alert-line text-amber-600 text-xl"></i>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-amber-900 mb-2">
                        O WhatsApp não abriu automaticamente
                      </p>
                      <a
                        href={whatsappFallback}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <i className="ri-whatsapp-line text-lg"></i>
                        Abrir WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="font-semibold text-gray-900 mb-6 text-lg">Dados de Contacto</h2>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      required
                      value={formData.nome}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-1">
                        Telefone *
                      </label>
                      <input
                        type="tel"
                        id="telefone"
                        name="telefone"
                        required
                        value={formData.telefone}
                        onChange={handleChange}
                        placeholder="+244 900 000 000"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-1">
                        Empresa (opcional)
                      </label>
                      <input
                        type="text"
                        id="empresa"
                        name="empresa"
                        value={formData.empresa}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="nif" className="block text-sm font-medium text-gray-700 mb-1">
                        NIF (opcional)
                      </label>
                      <input
                        type="text"
                        id="nif"
                        name="nif"
                        value={formData.nif}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="morada" className="block text-sm font-medium text-gray-700 mb-1">
                      Morada de Entrega *
                    </label>
                    <input
                      type="text"
                      id="morada"
                      name="morada"
                      required
                      value={formData.morada}
                      onChange={handleChange}
                      placeholder="Rua, Bairro, Município"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="observacoes" className="block text-sm font-medium text-gray-700 mb-1">
                      Observações (opcional)
                    </label>
                    <textarea
                      id="observacoes"
                      name="observacoes"
                      rows={4}
                      maxLength={500}
                      value={formData.observacoes}
                      onChange={handleChange}
                      placeholder="Informações adicionais sobre o pedido"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">{formData.observacoes.length}/500 caracteres</p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1e3a8a] text-white py-3 rounded-lg font-semibold hover:bg-[#1e40af] transition-colors mt-6 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? 'A processar...' : 'Confirmar Pedido'}
                </button>
              </form>
            </div>

            <div>
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                <h2 className="font-semibold text-gray-900 mb-4 text-lg">Resumo do Pedido</h2>

                {/* Aviso de produtos sob encomenda */}
                {hasOnRequestProducts && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                    <div className="flex items-start gap-2">
                      <i className="ri-time-line text-amber-600 text-lg mt-0.5"></i>
                      <div>
                        <p className="text-sm font-semibold text-amber-900 mb-1">
                          ⚠️ Produtos sob encomenda
                        </p>
                        <p className="text-xs text-amber-700">
                          Um ou mais produtos são sob encomenda — prazo de entrega a confirmar após pedido.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.productId} className="flex gap-3 pb-3 border-b">
                      <div className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</h3>
                        <p className="text-xs text-gray-500">Qtd: {item.quantity}</p>
                        {item.availability_status === 'on_request' && (
                          <span className="inline-flex items-center gap-1 text-xs text-amber-600 mt-1">
                            <i className="ri-time-line"></i>
                            Sob encomenda
                          </span>
                        )}
                        <p className="text-sm font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-gray-900">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">IVA</span>
                    <span className="font-medium text-gray-900">Incluído</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="font-bold text-xl text-gray-900">{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
                  <p className="font-medium mb-2">Após confirmar:</p>
                  <ul className="space-y-1 text-xs">
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                      <span>Receberá um email com os detalhes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                      <span>Será redirecionado para WhatsApp</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                      <span>Nossa equipa entrará em contacto</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
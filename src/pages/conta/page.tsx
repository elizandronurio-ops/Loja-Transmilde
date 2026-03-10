import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { useCustomerAuth } from '../../contexts/CustomerAuthContext';
import { supabase } from '../../lib/supabase';

type Order = {
  id: string;
  order_number: string;
  created_at: string;
  total: number;
  status: string;
  items: Array<{
    product_name: string;
    quantity: number;
    price: number;
  }>;
};

export default function ContaPage() {
  const { user, customer, loading, signOut, refreshCustomer } = useCustomerAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'perfil' | 'pedidos'>('perfil');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    nif: '',
    address: '',
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login?redirect=/conta');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name || '',
        phone: customer.phone || '',
        company: customer.company || '',
        nif: customer.nif || '',
        address: customer.address || '',
      });
    }
  }, [customer]);

  useEffect(() => {
    if (activeTab === 'pedidos' && customer) {
      loadOrders();
    }
  }, [activeTab, customer]);

  const loadOrders = async () => {
    if (!customer) return;
    
    setLoadingOrders(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('customer_email', customer.email)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Erro ao carregar pedidos:', error);
      setMessage({ type: 'error', text: 'Erro ao carregar os pedidos' });
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    setMessage(null);

    try {
      const { error } = await supabase
        .from('customers')
        .update({
          name: formData.name,
          phone: formData.phone,
          company: formData.company,
          nif: formData.nif,
          address: formData.address,
        })
        .eq('id', user.id);

      if (error) throw error;

      await refreshCustomer();
      setMessage({ type: 'success', text: 'Dados atualizados com sucesso!' });
      
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error('Erro ao atualizar dados:', error);
      setMessage({ type: 'error', text: 'Erro ao atualizar os dados. Tenta novamente.' });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Erro ao sair:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; color: string }> = {
      pending: { label: 'Pendente', color: 'bg-yellow-100 text-yellow-800' },
      processing: { label: 'Em processamento', color: 'bg-blue-100 text-blue-800' },
      completed: { label: 'Concluído', color: 'bg-green-100 text-green-800' },
      cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-800' },
    };

    const config = statusConfig[status] || { label: status, color: 'bg-gray-100 text-gray-800' };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="ri-loader-4-line text-4xl text-[#1e3a8a] animate-spin"></i>
          <p className="mt-4 text-gray-600">A carregar...</p>
        </div>
      </div>
    );
  }

  if (!user || !customer) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">A Minha Conta</h1>
            <p className="mt-2 text-gray-600">Bem-vindo, {customer.name}!</p>
          </div>

          {message && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <i
                  className={`${
                    message.type === 'success' ? 'ri-checkbox-circle-line' : 'ri-error-warning-line'
                  } text-xl`}
                ></i>
                <span>{message.text}</span>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="border-b border-gray-200">
              <div className="flex gap-8 px-6">
                <button
                  onClick={() => setActiveTab('perfil')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'perfil'
                      ? 'border-[#1e3a8a] text-[#1e3a8a]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <i className="ri-user-line mr-2"></i>
                  Perfil
                </button>
                <button
                  onClick={() => setActiveTab('pedidos')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'pedidos'
                      ? 'border-[#1e3a8a] text-[#1e3a8a]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <i className="ri-shopping-bag-line mr-2"></i>
                  Os Meus Pedidos
                </button>
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'perfil' && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Dados Pessoais</h2>
                    <p className="text-sm text-gray-600">
                      Atualiza as tuas informações pessoais e de contacto
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Nome Completo *
                        </label>
                        <input
                          type="text"
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          value={customer.email}
                          disabled
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-sm cursor-not-allowed"
                        />
                        <p className="mt-1 text-xs text-gray-500">O email não pode ser alterado</p>
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Telefone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+244 900 000 000"
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                          Empresa
                        </label>
                        <input
                          type="text"
                          id="company"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Nome da empresa (opcional)"
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="nif" className="block text-sm font-medium text-gray-700 mb-2">
                          NIF
                        </label>
                        <input
                          type="text"
                          id="nif"
                          value={formData.nif}
                          onChange={(e) => setFormData({ ...formData, nif: e.target.value })}
                          placeholder="Número de Identificação Fiscal"
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                        Morada Habitual
                      </label>
                      <textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        rows={3}
                        placeholder="Rua, número, bairro, cidade..."
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-sm resize-none"
                      ></textarea>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <i className="ri-logout-box-line"></i>
                        Sair da Conta
                      </button>

                      <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center gap-2 px-6 py-2.5 bg-[#1e3a8a] text-white rounded-lg hover:bg-[#1e40af] transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
                      >
                        {saving ? (
                          <>
                            <i className="ri-loader-4-line animate-spin"></i>
                            A guardar...
                          </>
                        ) : (
                          <>
                            <i className="ri-save-line"></i>
                            Guardar Alterações
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'pedidos' && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Os Meus Pedidos</h2>
                    <p className="text-sm text-gray-600">
                      Consulta o histórico dos teus pedidos e o estado de cada um
                    </p>
                  </div>

                  {loadingOrders ? (
                    <div className="text-center py-12">
                      <i className="ri-loader-4-line text-3xl text-[#1e3a8a] animate-spin"></i>
                      <p className="mt-4 text-gray-600">A carregar pedidos...</p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-12">
                      <i className="ri-shopping-bag-line text-5xl text-gray-300"></i>
                      <p className="mt-4 text-gray-600">Ainda não fizeste nenhum pedido</p>
                      <button
                        onClick={() => navigate('/loja')}
                        className="mt-6 px-6 py-2.5 bg-[#1e3a8a] text-white rounded-lg hover:bg-[#1e40af] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Explorar Produtos
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                              Número
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                              Data
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                              Produtos
                            </th>
                            <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                              Total
                            </th>
                            <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                              Estado
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map((order) => (
                            <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-4 px-4">
                                <span className="text-sm font-medium text-gray-900">
                                  #{order.order_number}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <span className="text-sm text-gray-600">
                                  {formatDate(order.created_at)}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="text-sm text-gray-600">
                                  {order.items && order.items.length > 0 ? (
                                    <div className="space-y-1">
                                      {order.items.slice(0, 2).map((item, idx) => (
                                        <div key={idx}>
                                          {item.quantity}x {item.product_name}
                                        </div>
                                      ))}
                                      {order.items.length > 2 && (
                                        <div className="text-xs text-gray-500">
                                          +{order.items.length - 2} produto(s)
                                        </div>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="text-gray-400">Sem detalhes</span>
                                  )}
                                </div>
                              </td>
                              <td className="py-4 px-4 text-right">
                                <span className="text-sm font-semibold text-gray-900">
                                  {formatPrice(order.total)}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-center">
                                {getStatusBadge(order.status)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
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
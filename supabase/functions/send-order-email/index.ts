import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface OrderItem {
  product_id: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  image: string;
  availability_status: string;
}

interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  email: string;
  phone: string;
  company: string | null;
  nif: string | null;
  address: string;
  notes: string | null;
  total: number;
  status: string;
  items: OrderItem[];
  created_at: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
    const resendApiKey = Deno.env.get('RESEND_API_KEY') ?? '';

    if (!resendApiKey) {
      console.error('RESEND_API_KEY não está definido nas secrets!');
      return new Response(
        JSON.stringify({ error: 'Configuração do servidor incompleta: RESEND_API_KEY em falta' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Verificar autenticação básica
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Não autorizado: token em falta' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { order_id } = await req.json();

    if (!order_id) {
      return new Response(JSON.stringify({ error: 'order_id é obrigatório' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Buscar pedido completo
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*')
      .eq('id', order_id)
      .maybeSingle();

    if (orderError || !order) {
      console.error('Erro ao buscar pedido:', orderError?.message);
      return new Response(
        JSON.stringify({ error: `Pedido não encontrado: ${orderError?.message || 'ID inválido'}` }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const orderData = order as Order;

    // Formatar preço
    const formatPrice = (price: number) => {
      return new Intl.NumberFormat('pt-AO', {
        style: 'currency',
        currency: 'AOA',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price);
    };

    // Verificar produtos sob encomenda
    const hasOnRequestProducts = orderData.items.some(
      (item) => item.availability_status === 'on_request'
    );

    // Template HTML para email da empresa
    const companyEmailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .header { background: #1e3a8a; color: #ffffff; padding: 30px 20px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { padding: 30px 20px; }
    .order-number { background: #f0f9ff; border-left: 4px solid #1e3a8a; padding: 15px; margin-bottom: 20px; }
    .order-number strong { color: #1e3a8a; font-size: 18px; }
    .section { margin-bottom: 25px; }
    .section h2 { color: #1e3a8a; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; }
    .info-row { display: flex; padding: 8px 0; border-bottom: 1px solid #f3f4f6; }
    .info-label { font-weight: bold; width: 140px; color: #6b7280; }
    .info-value { flex: 1; color: #111827; }
    .product-item { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 15px; margin-bottom: 10px; }
    .product-name { font-weight: bold; color: #111827; margin-bottom: 5px; }
    .product-details { font-size: 14px; color: #6b7280; }
    .product-price { font-weight: bold; color: #1e3a8a; margin-top: 5px; }
    .warning { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px; margin: 15px 0; color: #92400e; }
    .total { background: #1e3a8a; color: #ffffff; padding: 20px; text-align: right; font-size: 20px; font-weight: bold; margin-top: 20px; border-radius: 6px; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🔔 Novo Pedido Recebido</h1>
    </div>
    <div class="content">
      <div class="order-number">
        <strong>Pedido Nº ${orderData.order_number}</strong>
      </div>

      <div class="section">
        <h2>📋 Dados do Cliente</h2>
        <div class="info-row">
          <span class="info-label">Nome:</span>
          <span class="info-value">${orderData.customer_name}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Email:</span>
          <span class="info-value">${orderData.email}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Telefone:</span>
          <span class="info-value">${orderData.phone}</span>
        </div>
        ${orderData.company ? `
        <div class="info-row">
          <span class="info-label">Empresa:</span>
          <span class="info-value">${orderData.company}</span>
        </div>
        ` : ''}
        ${orderData.nif ? `
        <div class="info-row">
          <span class="info-label">NIF:</span>
          <span class="info-value">${orderData.nif}</span>
        </div>
        ` : ''}
        <div class="info-row">
          <span class="info-label">Morada:</span>
          <span class="info-value">${orderData.address}</span>
        </div>
      </div>

      <div class="section">
        <h2>📦 Produtos</h2>
        ${orderData.items.map((item) => `
          <div class="product-item">
            <div class="product-name">${item.name}</div>
            <div class="product-details">
              SKU: ${item.sku} | Quantidade: ${item.quantity}
            </div>
            ${item.availability_status === 'on_request' ? `
              <div style="color: #f59e0b; font-size: 13px; margin-top: 5px;">
                ⚠️ Produto sob encomenda — prazo a confirmar
              </div>
            ` : ''}
            <div class="product-price">
              ${item.quantity} × ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}
            </div>
          </div>
        `).join('')}
      </div>

      ${hasOnRequestProducts ? `
      <div class="warning">
        ⚠️ <strong>ATENÇÃO:</strong> Este pedido contém produtos sob encomenda — prazo de entrega a confirmar com o cliente.
      </div>
      ` : ''}

      ${orderData.notes ? `
      <div class="section">
        <h2>📝 Observações</h2>
        <p style="background: #f9fafb; padding: 15px; border-radius: 6px; margin: 0;">${orderData.notes}</p>
      </div>
      ` : ''}

      <div class="total">
        TOTAL: ${formatPrice(orderData.total)}
      </div>
    </div>
    <div class="footer">
      <p>Este email foi gerado automaticamente pelo sistema Transmilde.</p>
      <p>Data: ${new Date(orderData.created_at).toLocaleString('pt-AO')}</p>
    </div>
  </div>
</body>
</html>
    `;

    // Template HTML para email do cliente
    const customerEmailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .header { background: #1e3a8a; color: #ffffff; padding: 30px 20px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { padding: 30px 20px; }
    .success-box { background: #d1fae5; border-left: 4px solid #10b981; padding: 15px; margin-bottom: 20px; color: #065f46; }
    .order-number { background: #f0f9ff; border-left: 4px solid #1e3a8a; padding: 15px; margin-bottom: 20px; }
    .order-number strong { color: #1e3a8a; font-size: 18px; }
    .section { margin-bottom: 25px; }
    .section h2 { color: #1e3a8a; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; }
    .product-item { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 15px; margin-bottom: 10px; }
    .product-name { font-weight: bold; color: #111827; margin-bottom: 5px; }
    .product-details { font-size: 14px; color: #6b7280; }
    .product-price { font-weight: bold; color: #1e3a8a; margin-top: 5px; }
    .warning { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px; margin: 15px 0; color: #92400e; }
    .total { background: #1e3a8a; color: #ffffff; padding: 20px; text-align: right; font-size: 20px; font-weight: bold; margin-top: 20px; border-radius: 6px; }
    .next-steps { background: #f0f9ff; border: 1px solid #bfdbfe; border-radius: 6px; padding: 20px; margin-top: 20px; }
    .next-steps h3 { color: #1e3a8a; margin-top: 0; }
    .next-steps ul { margin: 10px 0; padding-left: 20px; }
    .next-steps li { margin: 8px 0; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; }
    .contact-info { margin-top: 15px; }
    .contact-info a { color: #1e3a8a; text-decoration: none; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✅ Pedido Confirmado</h1>
    </div>
    <div class="content">
      <div class="success-box">
        <strong>Obrigado, ${orderData.customer_name}!</strong><br>
        O seu pedido foi recebido com sucesso.
      </div>

      <div class="order-number">
        <strong>Pedido Nº ${orderData.order_number}</strong>
      </div>

      <div class="section">
        <h2>📦 Resumo do Pedido</h2>
        ${orderData.items.map((item) => `
          <div class="product-item">
            <div class="product-name">${item.name}</div>
            <div class="product-details">
              SKU: ${item.sku} | Quantidade: ${item.quantity}
            </div>
            ${item.availability_status === 'on_request' ? `
              <div style="color: #f59e0b; font-size: 13px; margin-top: 5px;">
                ⚠️ Produto sob encomenda — prazo a confirmar
              </div>
            ` : ''}
            <div class="product-price">
              ${item.quantity} × ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}
            </div>
          </div>
        `).join('')}
      </div>

      ${hasOnRequestProducts ? `
      <div class="warning">
        ⚠️ <strong>Nota:</strong> O seu pedido contém produtos sob encomenda. O prazo de entrega será confirmado pela nossa equipa.
      </div>
      ` : ''}

      <div class="total">
        TOTAL: ${formatPrice(orderData.total)}
      </div>

      <div class="next-steps">
        <h3>📞 Próximos Passos</h3>
        <ul>
          <li>A nossa equipa entrará em contacto em breve via WhatsApp ou telefone</li>
          <li>Confirmaremos os detalhes do pedido e prazo de entrega</li>
          <li>Enviaremos informações sobre pagamento e entrega</li>
        </ul>
      </div>

      <div class="contact-info">
        <p><strong>Precisa de ajuda?</strong></p>
        <p>
          📞 Telefone: <a href="tel:+244930649990">+244 930 649 990</a><br>
          📧 Email: <a href="mailto:info@transmilde.ao">info@transmilde.ao</a><br>
          💬 WhatsApp: <a href="https://wa.me/244930649990">+244 930 649 990</a>
        </p>
      </div>
    </div>
    <div class="footer">
      <p><strong>Transmilde</strong> — Equipamentos e Soluções Industriais</p>
      <p>Data do pedido: ${new Date(orderData.created_at).toLocaleString('pt-AO')}</p>
    </div>
  </div>
</body>
</html>
    `;

    // Enviar email para a empresa
    console.log('A enviar email para info@transmilde.ao...');
    const companyEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'Transmilde <no-reply@transmilde.ao>',
        to: ['info@transmilde.ao'],
        subject: `🔔 Novo Pedido #${orderData.order_number} — ${orderData.customer_name}`,
        html: companyEmailHtml,
      }),
    });

    if (!companyEmailResponse.ok) {
      const errorText = await companyEmailResponse.text();
      console.error('Erro ao enviar email para empresa:', errorText);
      throw new Error(`Falha ao enviar email para empresa: ${errorText}`);
    }

    const companyEmailResult = await companyEmailResponse.json();
    console.log('Email enviado para empresa:', companyEmailResult);

    // Enviar email de confirmação para o cliente
    console.log(`A enviar email de confirmação para ${orderData.email}...`);
    const customerEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'Transmilde <no-reply@transmilde.ao>',
        to: [orderData.email],
        subject: `✅ Pedido Confirmado #${orderData.order_number}`,
        html: customerEmailHtml,
      }),
    });

    if (!customerEmailResponse.ok) {
      const errorText = await customerEmailResponse.text();
      console.error('Erro ao enviar email para cliente:', errorText);
      throw new Error(`Falha ao enviar email para cliente: ${errorText}`);
    }

    const customerEmailResult = await customerEmailResponse.json();
    console.log('Email enviado para cliente:', customerEmailResult);

    // Atualizar pedido com flag de email enviado
    await supabase
      .from('orders')
      .update({ email_sent: true })
      .eq('id', order_id);

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Emails enviados com sucesso',
        company_email_id: companyEmailResult.id,
        customer_email_id: customerEmailResult.id,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro interno';
    console.error('Edge function error:', message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

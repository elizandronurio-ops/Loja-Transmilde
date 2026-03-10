import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';

    if (!serviceRoleKey) {
      console.error('SUPABASE_SERVICE_ROLE_KEY não está definido nas secrets!');
      return new Response(JSON.stringify({ error: 'Configuração do servidor incompleta: SERVICE_ROLE_KEY em falta' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Cliente admin com service role key — tem permissões totais
    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // Verificar token do utilizador que chama a função
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Não autorizado: token em falta' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user: callerUser }, error: authError } = await supabaseAdmin.auth.getUser(token);

    if (authError || !callerUser) {
      console.error('Erro ao validar token:', authError?.message);
      return new Response(JSON.stringify({ error: 'Token inválido ou expirado' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verificar se o utilizador que chama é admin (usando service role)
    const { data: adminCheck, error: adminCheckError } = await supabaseAdmin
      .from('admin_users')
      .select('role')
      .eq('id', callerUser.id)
      .maybeSingle();

    if (adminCheckError) {
      console.error('Erro ao verificar admin:', adminCheckError.message);
    }

    if (!adminCheck || adminCheck.role !== 'admin') {
      return new Response(JSON.stringify({ error: 'Sem permissões de administrador' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { method } = req;
    const url = new URL(req.url);
    const action = url.searchParams.get('action');

    // ── LISTAR utilizadores ──────────────────────────────────────────────────
    if (method === 'GET' && action === 'list') {
      const { data: adminUsers, error } = await supabaseAdmin
        .from('admin_users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const { data: { users: authUsers } } = await supabaseAdmin.auth.admin.listUsers();
      const authMap = new Map(authUsers.map((u) => [u.id, u.email]));

      const result = adminUsers.map((u) => ({
        ...u,
        email: u.email || authMap.get(u.id) || '',
      }));

      return new Response(JSON.stringify({ users: result }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ── CRIAR utilizador ─────────────────────────────────────────────────────
    if (method === 'POST' && action === 'create') {
      const body = await req.json();
      const { email, password, name, role } = body;

      if (!email || !password || !name) {
        return new Response(JSON.stringify({ error: 'Email, password e nome são obrigatórios' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Verificar se já existe na tabela admin_users
      const { data: existingAdmin } = await supabaseAdmin
        .from('admin_users')
        .select('id')
        .eq('email', email)
        .maybeSingle();

      if (existingAdmin) {
        return new Response(JSON.stringify({ error: 'Já existe um utilizador admin com este email' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Criar utilizador no Auth com service role
      const { data: newUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

      if (createError) {
        console.error('Erro ao criar utilizador no Auth:', createError.message);
        let msg = createError.message;
        if (msg.includes('already been registered') || msg.includes('already exists')) {
          msg = 'Este email já está registado no sistema';
        }
        return new Response(JSON.stringify({ error: msg }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Inserir na tabela admin_users com service role
      const { error: insertError } = await supabaseAdmin.from('admin_users').insert({
        id: newUser.user.id,
        name,
        role: role || 'operator',
        email,
        active: true,
      });

      if (insertError) {
        console.error('Erro ao inserir em admin_users:', insertError.message);
        // Rollback: apagar utilizador criado no Auth
        await supabaseAdmin.auth.admin.deleteUser(newUser.user.id);
        throw insertError;
      }

      return new Response(JSON.stringify({ success: true, userId: newUser.user.id }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ── ATUALIZAR utilizador ─────────────────────────────────────────────────
    if (method === 'PUT' && action === 'update') {
      const body = await req.json();
      const { id, name, role, active, password } = body;

      if (!id) {
        return new Response(JSON.stringify({ error: 'ID é obrigatório' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const updateData: Record<string, unknown> = {
        name,
        role,
        active,
        updated_at: new Date().toISOString(),
      };

      const { error: updateError } = await supabaseAdmin
        .from('admin_users')
        .update(updateData)
        .eq('id', id);

      if (updateError) throw updateError;

      if (password) {
        const { error: pwError } = await supabaseAdmin.auth.admin.updateUserById(id, { password });
        if (pwError) throw pwError;
      }

      if (active === false) {
        await supabaseAdmin.auth.admin.updateUserById(id, { ban_duration: '876600h' });
      } else if (active === true) {
        await supabaseAdmin.auth.admin.updateUserById(id, { ban_duration: 'none' });
      }

      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ── ELIMINAR utilizador ──────────────────────────────────────────────────
    if (method === 'DELETE' && action === 'delete') {
      const body = await req.json();
      const { id } = body;

      if (!id) {
        return new Response(JSON.stringify({ error: 'ID é obrigatório' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (id === callerUser.id) {
        return new Response(JSON.stringify({ error: 'Não podes eliminar a tua própria conta' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      await supabaseAdmin.from('admin_users').delete().eq('id', id);
      await supabaseAdmin.auth.admin.deleteUser(id);

      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Ação não encontrada' }), {
      status: 404,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro interno';
    console.error('Edge function error:', message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

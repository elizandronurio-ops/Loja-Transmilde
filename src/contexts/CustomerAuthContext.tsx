import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

type Customer = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  nif?: string;
  address?: string;
};

type CustomerAuthContextType = {
  user: User | null;
  customer: Customer | null;
  loading: boolean;
  signOut: () => Promise<void>;
  refreshCustomer: () => Promise<void>;
};

const CustomerAuthContext = createContext<CustomerAuthContextType | undefined>(undefined);

async function loadOrCreateCustomer(authUser: User): Promise<Customer | null> {
  try {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle();

    if (error) {
      // Ignorar erro de recursão infinita do RLS — não bloqueia o cliente
      if (
        error.message?.includes('infinite recursion') ||
        error.code === '42P17'
      ) {
        console.warn('[CustomerAuth] Aviso RLS (recursão) — a continuar sem dados do perfil');
        // Devolver dados mínimos do authUser para não bloquear a sessão
        return {
          id: authUser.id,
          name: authUser.user_metadata?.name || authUser.email?.split('@')[0] || 'Cliente',
          email: authUser.email || '',
          phone: authUser.user_metadata?.phone || undefined,
          company: authUser.user_metadata?.company || undefined,
          nif: authUser.user_metadata?.nif || undefined,
          address: authUser.user_metadata?.address || undefined,
        };
      }
      console.error('[CustomerAuth] Erro ao carregar cliente:', error.message);
      return null;
    }

    if (data) return data as Customer;

    // Criar registo automaticamente se não existir
    const newCustomer = {
      id: authUser.id,
      name: authUser.user_metadata?.name || authUser.email?.split('@')[0] || 'Cliente',
      email: authUser.email || '',
      phone: authUser.user_metadata?.phone || null,
      company: authUser.user_metadata?.company || null,
      nif: authUser.user_metadata?.nif || null,
      address: authUser.user_metadata?.address || null,
    };

    const { data: created, error: createError } = await supabase
      .from('customers')
      .insert([newCustomer])
      .select()
      .maybeSingle();

    if (createError) {
      if (
        createError.message?.includes('infinite recursion') ||
        createError.code === '42P17'
      ) {
        console.warn('[CustomerAuth] Aviso RLS na criação — a continuar com dados mínimos');
        return newCustomer as Customer;
      }
      console.error('[CustomerAuth] Erro ao criar cliente:', createError.message);
      return null;
    }

    return created as Customer;
  } catch (err) {
    console.error('[CustomerAuth] Excepção:', err);
    return null;
  }
}

export function CustomerAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const initDone = useRef(false);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();

      if (error) console.error('[CustomerAuth] getSession erro:', error.message);

      if (!mounted) return;

      if (session?.user) {
        setUser(session.user);
        const c = await loadOrCreateCustomer(session.user);
        if (mounted) setCustomer(c);
      }

      if (mounted) {
        setLoading(false);
        initDone.current = true;
      }
    };

    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;

      console.log('[CustomerAuth] evento:', event);

      // Ignorar evento inicial — já tratado pelo getSession acima
      if (event === 'INITIAL_SESSION') return;

      if (event === 'SIGNED_OUT' || !session) {
        setUser(null);
        setCustomer(null);
        setLoading(false);
        return;
      }

      if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') && initDone.current) {
        setUser(session.user);
        setLoading(true);
        const c = await loadOrCreateCustomer(session.user);
        if (mounted) {
          setCustomer(c);
          setLoading(false);
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const refreshCustomer = async () => {
    if (!user) return;
    setLoading(true);
    const c = await loadOrCreateCustomer(user);
    setCustomer(c);
    setLoading(false);
  };

  const signOut = async () => {
    setUser(null);
    setCustomer(null);
    await supabase.auth.signOut();
  };

  return (
    <CustomerAuthContext.Provider value={{ user, customer, loading, signOut, refreshCustomer }}>
      {children}
    </CustomerAuthContext.Provider>
  );
}

export function useCustomerAuth() {
  const ctx = useContext(CustomerAuthContext);
  if (!ctx) throw new Error('useCustomerAuth deve ser usado dentro de CustomerAuthProvider');
  return ctx;
}

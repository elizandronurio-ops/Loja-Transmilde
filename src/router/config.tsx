import { lazy, Suspense } from 'react';
import { RouteObject } from 'react-router-dom';
import CustomerProtectedRoute from '../components/customer/CustomerProtectedRoute';

const HomePage = lazy(() => import('../pages/home/page'));
const LojaPage = lazy(() => import('../pages/loja/page'));
const ProdutoPage = lazy(() => import('../pages/produto/page'));
const CarrinhoPage = lazy(() => import('../pages/carrinho/page'));
const CheckoutPage = lazy(() => import('../pages/checkout/page'));
const ObrigadoPage = lazy(() => import('../pages/obrigado/page'));
const ContactosPage = lazy(() => import('../pages/contactos/page'));
const RegistoPage = lazy(() => import('../pages/registo/page'));
const LoginPage = lazy(() => import('../pages/login/page'));
const ContaPage = lazy(() => import('../pages/conta/page'));
const FaqPage = lazy(() => import('../pages/faq/page'));
const TermosPage = lazy(() => import('../pages/termos/page'));
const PrivacidadePage = lazy(() => import('../pages/privacidade/page'));
const SobrePage = lazy(() => import('../pages/sobre/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));

const Fallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const S = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<Fallback />}>{children}</Suspense>
);

const routes: RouteObject[] = [
  { path: '/', element: <S><HomePage /></S> },
  { path: '/loja', element: <S><LojaPage /></S> },
  { path: '/produto/:slug', element: <S><ProdutoPage /></S> },
  { path: '/carrinho', element: <S><CarrinhoPage /></S> },
  { path: '/checkout', element: <S><CheckoutPage /></S> },
  { path: '/obrigado', element: <S><ObrigadoPage /></S> },
  { path: '/contactos', element: <S><ContactosPage /></S> },
  { path: '/registo', element: <S><RegistoPage /></S> },
  { path: '/login', element: <S><LoginPage /></S> },
  { path: '/faq', element: <S><FaqPage /></S> },
  { path: '/termos', element: <S><TermosPage /></S> },
  { path: '/privacidade', element: <S><PrivacidadePage /></S> },
  { path: '/sobre', element: <S><SobrePage /></S> },
  {
    path: '/conta',
    element: (
      <S>
        <CustomerProtectedRoute>
          <ContaPage />
        </CustomerProtectedRoute>
      </S>
    ),
  },
  { path: '*', element: <S><NotFoundPage /></S> },
];

export default routes;

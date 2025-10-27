import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import store from './app/store';
import './index.css';

const Home = React.lazy(() => import('./pages/Home'));
const ProductDetail = React.lazy(() => import('./components/ProductDetail'));
const Cart = React.lazy(() => import('./components/Cart'));
const Checkout = React.lazy(() => import('./pages/Checkout'));
const NotFound = React.lazy(() => import('./components/NotFound'));
const Header = React.lazy(() => import('./components/Header'));

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <Suspense fallback={<div>Loading header...</div>}>
          <Header />
        </Suspense>
        <Suspense fallback={<div>Loading home...</div>}>
          <Home />
        </Suspense>
      </>
    )
  },
  {
    path: '/product/:id',
    element: (
      <Suspense fallback={<div>Loading product...</div>}>
        <ProductDetail />
      </Suspense>
    )
  },
  {
    path: '/cart',
    element: (
      <Suspense fallback={<div>Loading cart...</div>}>
        <Cart />
      </Suspense>
    )
  },
  {
    path: '/checkout',
    element: (
      <Suspense fallback={<div>Loading checkout...</div>}>
        <Checkout />
      </Suspense>
    )
  },
  { path: '*', element: <NotFound /> }
]);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);

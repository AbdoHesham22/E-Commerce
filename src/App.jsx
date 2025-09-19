import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import SignUp from './pages/SignUp';
import PageNotFound from './pages/PageNotFound';
import AppLayout from './ui/AppLayout';
import LogIn from './pages/LogIn';
import Cart from './pages/Cart';
import Product from './pages/Product';
import Account from './pages/Account';
import WishList from './pages/WishList';
import CheckOut from './pages/CheckOut';
import ProtectedRoute from './ui/ProtectedRoute';
import { useUser } from './authentication/AuthContext';
import { Toaster } from 'react-hot-toast';
import { CheckoutProvider } from './context/CheckOutContext';
import Orders from './pages/Orders';

const queryClient = new QueryClient({});

function App() {
   const { user } = useUser();

   return (
      <QueryClientProvider client={queryClient}>
         <CheckoutProvider>
            <BrowserRouter>
               <Routes>
                  <Route
                     element={
                        <ProtectedRoute>
                           <AppLayout />
                        </ProtectedRoute>
                     }
                  >
                     <Route index element={<Home />} />
                     <Route path="about" element={<About />} />
                     <Route
                        path="product/:id/:category"
                        element={<Product />}
                     />
                     <Route path="contact" element={<Contact />} />
                     <Route path="cart" element={<Cart />} />
                     <Route path="account" element={<Account />} />
                     <Route path="wishlist" element={<WishList />} />
                     <Route path="checkout" element={<CheckOut />} />
                     <Route path="orders" element={<Orders />} />
                  </Route>
                  <Route path="*" element={<PageNotFound />} />
                  <Route path="signup" element={<SignUp />} />
                  <Route path="LOGIN" element={<LogIn />} />
               </Routes>
            </BrowserRouter>
         </CheckoutProvider>
         <Toaster
            position="top-center"
            gutter={12}
            containerStyle={{ margin: '8px' }}
            toastOptions={{
               success: {
                  duration: 3000,
               },
               error: {
                  duration: 5000,
               },
               style: {
                  fontSize: '16px',
                  maxWidth: '500px',
                  padding: '16px 24px',
                  color: 'var(--color-grey-700)',
                  backgroundColor: 'var(--color-grey-0)',
               },
            }}
         />
      </QueryClientProvider>
   );
}

export default App;

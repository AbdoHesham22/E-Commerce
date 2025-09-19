import { createContext, useContext, useState } from 'react';

const Checkout = createContext();

function CheckoutProvider({ children }) {
   const [checkArr, setCheckArr] = useState([]);
   return (
      <Checkout.Provider value={{ checkArr, setCheckArr }}>
         {children}
      </Checkout.Provider>
   );
}

function useCheckout() {
   const context = useContext(Checkout);

   if (context === undefined)
      throw new Error('UserContext was used outside of the UserProvider');

   return context;
}

export { CheckoutProvider, useCheckout };

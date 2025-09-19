import CartTable from '../features/Cart/CartTable';
import CartRow from '../features/Cart/CartRow';
import CatrContainer from '../features/Cart/CatrContainer';
import PageWrapper from '../ui/PageWrapper';
import Row from '../ui/Row';
import HeaderRow from '../features/Cart/HeaderRow';
import CartButtons from '../features/Cart/CartButtons';
import CartActions from '../features/Cart/CartActions';
import useCardItems from '../features/Home/useCardItems';
import CartItem from '../features/Cart/CartItem';
import Empty from '../ui/Empty';
import Spinner from '../ui/Spinner';
import { useEffect, useState } from 'react';

function Cart() {
   const { cart, isLoading, error } = useCardItems();
   const [cartItems, setCartItems] = useState([]);
   const total = cartItems?.reduce(
      (acc, cur) =>
         cur.category === 'products'
            ? acc + cur.quantity * cur.price
            : acc + cur.quantity * cur.price - cur.discount,
      0
   );

   useEffect(() => {
      const newData = cart?.map((item) => {
         return { ...item, quantity: 1 };
      });

      setCartItems(newData);
   }, [cart]);

   function increaseQty(id, category) {
      setCartItems((prev) =>
         prev.map((item) =>
            item.id === id && item.category === category
               ? { ...item, quantity: item.quantity + 1 }
               : item
         )
      );
   }

   function decreaseQty(id, category) {
      setCartItems((prev) =>
         prev.map((item) =>
            item.id === id && item.category === category && item.quantity > 1
               ? { ...item, quantity: item.quantity - 1 }
               : item
         )
      );
   }

   if (isLoading) return <Spinner />;

   return (
      <PageWrapper>
         <CatrContainer>
            {cart?.length === 0 ? (
               <Empty name={'Cart'} />
            ) : (
               <>
                  <Row styles=" mt-[60px]">
                     <CartTable>
                        <HeaderRow />

                        {cart?.length > 0 &&
                           cartItems?.map((item, index) => (
                              <CartItem
                                 item={item}
                                 index={index}
                                 key={index}
                                 increaseQty={increaseQty}
                                 decreaseQty={decreaseQty}
                              />
                           ))}
                     </CartTable>
                  </Row>
                  <Row styles="w-[1200px] mt-6">
                     <CartButtons />
                  </Row>

                  <Row styles=" mt-[80px] mb-[80px]">
                     <CartActions total={total} cartItems={cartItems} />
                  </Row>
               </>
            )}
         </CatrContainer>
      </PageWrapper>
   );
}

export default Cart;

import { useLocation, useNavigate } from 'react-router-dom';
import { useCheckout } from '../../context/CheckOutContext';
import OrangeButton from '../../ui/OrangeButton';
import { formatUSD } from '../../utils/helpers';

function CartActions({ total, cartItems }) {
   const navigate = useNavigate();
   const { setCheckArr } = useCheckout();
   const { pathname } = useLocation();

   function goToCheckout() {
      setCheckArr(cartItems);
      navigate('/checkout', { state: { from: pathname } });
   }
   return (
      <div className="flex justify-between items-start max-lg:items-center max-lg:flex-col max-lg:gap-5">
         <div className="max-w-[530px] flex justify-between max-lg:w-full items-center">
            <input
               placeholder="Coupon Code"
               className=" py-4 pl-6 w-[300px] max-xs:w-[200px] max-xs:py-2 max-xs:pl-2 border border-black rounded"
            />
            <OrangeButton>Apply Coupon</OrangeButton>
         </div>
         <div className="max-w-[470px] border-2 border-black rounded py-8 px-6 max-lg:mx-auto w-full">
            <h4 className=" text-xl font-medium mb-6">Cart Total</h4>
            <p className="flex justify-between items-center border-b border-b-1 border-b-black pb-4">
               <span>Subtotal:</span>
               <span>{formatUSD(total)}</span>
            </p>

            <p className="flex justify-between items-center border-b border-b-1 border-b-black pb-4 mt-4 ">
               <span>Shipping:</span>
               <span>free</span>
            </p>

            <p className="flex justify-between items-center mb-4 mt-4">
               <span>Total:</span>
               <span>{formatUSD(total)}</span>
            </p>
            <div className="flex justify-center">
               <OrangeButton styles={'mx-auto'} onClick={goToCheckout}>
                  Procees to checkout
               </OrangeButton>
            </div>
         </div>
      </div>
   );
}

export default CartActions;

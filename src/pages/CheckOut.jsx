import CheckOutLayout from '../features/checkout/CheckOutLayout';
import CheckOutForm from '../features/checkout/CheckOutForm';
import ApplyCheckOut from '../features/checkout/ApplyCheckOut';
import PageWrapper from '../ui/PageWrapper';
import { useCheckout } from '../context/CheckOutContext';
import { FormProvider, useForm } from 'react-hook-form';
import useAddToOrders from '../orders/useAddToOrders';
import { useUser } from '../authentication/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import useDeleteCarcItems from '../features/Cart/useDeleteCartItems';

function CheckOut() {
   const show = false;
   const navigate = useNavigate();
   const { checkArr } = useCheckout();
   const { isPending, error, addToOrders } = useAddToOrders();
   const { deleteCartItems } = useDeleteCarcItems(show);
   const { user } = useUser();
   const userId = user.uid;
   const methods = useForm();
   const location = useLocation();
   const from = location.state?.from;

   function onSubmit(data) {
      const order = { data, ...checkArr };
      if (checkArr?.length === 0) return;

      if (from === '/cart') {
         addToOrders({ userId, order });
         deleteCartItems({ userId, show });
         navigate('/orders');
      } else {
         addToOrders({ userId, order });
         navigate('/orders');
      }
   }

   return (
      <PageWrapper>
         <CheckOutLayout>
            <FormProvider {...methods}>
               <CheckOutForm />
               <ApplyCheckOut
                  checkArr={checkArr}
                  onSubmit={methods.handleSubmit(onSubmit)}
                  isPending={isPending}
               />
            </FormProvider>
         </CheckOutLayout>
      </PageWrapper>
   );
}

export default CheckOut;

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToOrders as addToOrdersApi } from '../services/apiServices';
import toast from 'react-hot-toast';

function useAddToOrders() {
   const queryQlient = useQueryClient();

   const {
      mutate: addToOrders,
      isPending,
      error,
   } = useMutation({
      mutationFn: ({ userId, order }) => addToOrdersApi({ userId, order }),
      onSuccess: () => {
         queryQlient.invalidateQueries(['orders']);
         toast.success('Your order has been placed successfully!🎉');
      },
      onError: () => {
         toast.error(error?.message);
      },
   });

   return { isPending, error, addToOrders };
}

export default useAddToOrders;

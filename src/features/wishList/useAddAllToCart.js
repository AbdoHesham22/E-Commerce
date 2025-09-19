import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addAllToCart } from '../../services/apiServices';
import toast from 'react-hot-toast';

function useAddAllToCart() {
   const queryQlient = useQueryClient();
   const {
      mutate: addItems,
      isPending,
      error: AddingError,
   } = useMutation({
      mutationFn: ({ userId, products }) => addAllToCart({ userId, products }),
      onSuccess: () => {
         queryQlient.invalidateQueries(['cart']);
         toast.success('Items added to cart');
      },
      onError: () => {
         toast.error('Error adding to cart');
      },
   });

   return { addItems, isPending, AddingError };
}

export default useAddAllToCart;

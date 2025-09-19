import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToCart } from '../../services/apiServices';
import toast from 'react-hot-toast';

function useAddToCard(category) {
   const queryClient = useQueryClient();
   const {
      mutate: addItem,
      isPending,
      error,
   } = useMutation({
      mutationFn: ({ userId, product }) => addToCart({ userId, product }),
      onSuccess: () => {
         toast.success('Item added to cart');
      },
      onError: () => {
         toast.error('Error adding to cart');
      },

      onMutate: async ({ userId, product }) => {
         await queryClient.cancelQueries(['cart', userId]);

         const previousData = queryClient.getQueryData(['cart', userId]);

         queryClient.setQueryData(['cart', userId], (old) => {
            return [product, ...old];
         });

         return { previousData };
      },

      onError: (error, oobjData, context) => {
         if (context.previousData) {
            queryClient.setQueryData(
               ['cart', oobjData.userId],
               context.previousData
            );
         }
         toast.error('Error adding to cart');
      },
      onSettled: (data, error, { userId }) => {
         queryClient.invalidateQueries(['cart', userId]);
      },
   });

   return { addItem, isPending, error };
}

export default useAddToCard;

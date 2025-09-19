import { useQuery } from '@tanstack/react-query';
import { getCart } from '../../services/apiServices';
import { useUser } from '../../authentication/AuthContext';

function useCardItems() {
   const { user } = useUser();
   const userId = user?.uid;

   const {
      data: cart,
      isLoading,
      error,
   } = useQuery({
      queryFn: () => getCart(userId),
      queryKey: ['cart', userId],
      enabled: !!userId,
   });

   return { cart, isLoading, error };
}

export default useCardItems;

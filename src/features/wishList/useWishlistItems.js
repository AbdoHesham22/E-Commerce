import { useQuery } from '@tanstack/react-query';
import { useUser } from '../../authentication/AuthContext';
import { getWishlist } from '../../services/apiServices';

function useWishlistItems() {
   const { user } = useUser();
   const userId = user?.uid;

   const {
      data: wishlist,
      isLoading,
      error,
   } = useQuery({
      queryFn: () => getWishlist(userId),
      queryKey: ['wishlist', userId],
      enabled: !!userId,
   });

   return { wishlist, isLoading, error };
}

export default useWishlistItems;

import { useQuery } from '@tanstack/react-query';
import { getOrders } from '../services/apiServices';
import { useUser } from '../authentication/AuthContext';

function useGetOrders() {
   const { user } = useUser();
   const userId = user.uid;
   const { data, isLoading, error } = useQuery({
      queryFn: () => getOrders(userId),
      queryKey: ['orders'],
   });
   return { data, isLoading, error };
}

export default useGetOrders;

import { useQuery } from '@tanstack/react-query';
import { getFlashSales } from '../../services/apiServices';

export function useFlashSales() {
   const {
      data: sales,
      isLoading,
      error,
   } = useQuery({
      queryKey: ['flashSales'],
      queryFn: getFlashSales,
   });

   return { sales, isLoading, error };
}

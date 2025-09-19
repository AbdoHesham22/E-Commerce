import { useEffect, useState } from 'react';
import Card from './Card';
import InfoCard from './InfoCard';
import { getFlashSales } from '../../services/apiServices';
import { useFlashSales } from './useFlashSales';
import Spinner from '../../ui/Spinner';
import OrangeButton from '../../ui/OrangeButton';
import PaginationButtons from './PaginationButtons';
import InfoCardHeader from './InfoCardHeader';

function Sales() {
   const { sales, isLoading, error } = useFlashSales();
   const [viewAll, setViewAll] = useState(false);

   const [page, setPage] = useState(1);
   const pageSize = 4;
   const pageCount = Math.ceil(sales?.length / pageSize);

   function onGoRight() {
      if (viewAll) return;

      page < pageCount ? setPage((curPage) => curPage + 1) : setPage(pageCount);
   }
   function onGoLeft() {
      if (viewAll) return;

      page > 1 ? setPage((curPage) => curPage - 1) : setPage(1);
   }

   const pagiData = sales?.slice((page - 1) * pageSize, pageSize * page);

   const askedForView = viewAll ? sales : sales?.slice(0, 4);
   const finalData = viewAll ? askedForView : pagiData;

   function onViewAll() {
      setViewAll((cur) => !cur);
   }

   return (
      <>
         <InfoCard text="Today’s">
            <div className="flex gap-[100px] items-end  ml-[70px] ">
               <InfoCardHeader>Sales</InfoCardHeader>
               <div className="w-[300px] flex items-center justify-between max-sm:hidden">
                  <div>
                     <div className="text-xs font-medium m-0">Days</div>
                     <div className="text-[32px] font-bold tracking-[1.5px] m-0">
                        03
                     </div>
                  </div>

                  <div className="text-brandRed text-3xl">:</div>

                  <div>
                     <div className="text-xs font-medium m-0">Hours</div>
                     <div className="text-[32px] font-bold tracking-[1.5px] m-0">
                        23
                     </div>
                  </div>

                  <div className="text-brandRed text-3xl">:</div>
                  <div>
                     <div className="text-xs font-medium m-0">Minutes</div>
                     <div className="text-[32px] font-bold tracking-[1.5px] m-0">
                        19
                     </div>
                  </div>

                  <div className="text-brandRed text-3xl">:</div>
                  <div>
                     <div className="text-xs font-medium m-0">Seconds</div>
                     <div className="text-[32px] font-bold tracking-[1.5px] m-0">
                        56
                     </div>
                  </div>
               </div>
            </div>
            <PaginationButtons
               onGoLeft={onGoLeft}
               onGoRight={onGoRight}
               viewAll={viewAll}
               page={page}
               pageCount={pageCount}
            />
         </InfoCard>

         {isLoading ? <Spinner /> : <Card products={finalData} isSale={true} />}

         <div className="flex justify-center mt-[60px]">
            {!viewAll && (
               <OrangeButton onClick={onViewAll}>
                  View All Products
               </OrangeButton>
            )}
         </div>

         <hr className="mt-[60px] text-black border" />
      </>
   );
}

export default Sales;

import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';

function PaginationButtons({
   onGoLeft,
   onGoRight,
   viewAll,
   pageCount,
   page,
   catog,
}) {
   return (
      <div
         className={`flex gap-2 items-center text-2xl max-md:text-lg ${
            viewAll ? 'hidden' : ''
         }`}
      >
         <button
            disabled={page === 1}
            className={`w-12 h-12 max-md:w-10 max-md:h-10 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer 
                
            `}
            onClick={onGoLeft}
         >
            <HiArrowNarrowLeft className=" font-thin opacity-70" />
         </button>

         <button
            disabled={catog ? false : pageCount === page}
            className="w-12 h-12 max-md:w-10 max-md:h-10 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer "
            onClick={onGoRight}
         >
            <HiArrowNarrowRight className=" font-thin opacity-70" />
         </button>
      </div>
   );
}

export default PaginationButtons;

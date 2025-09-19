import { useState } from 'react';
import { FaDollarSign, FaShoppingBag, FaStore } from 'react-icons/fa';
import { FaSackDollar } from 'react-icons/fa6';

function SiteStats() {
   const [active, setActive] = useState(null);
   const iconsStyles = `text-5xl  font-light opacity-80 `;

   const stats = [
      {
         icon: <FaStore className={iconsStyles} />,
         value: '10.5k',
         label: 'Sellers active our site',
      },
      {
         icon: <FaDollarSign className={iconsStyles} />,
         value: '33k',
         label: 'Mopnthly Produduct Sale',
      },
      {
         icon: <FaShoppingBag className={iconsStyles} />,
         value: '45.5k',
         label: 'SCustomer active in our site',
      },
      {
         icon: <FaSackDollar className={iconsStyles} />,
         value: '25k',
         label: 'Anual gross sale in our site',
      },
   ];

   return (
      <ul className="mx-auto flex justify-center items-center gap-[30px] max-w-[1200px] flex-wrap ">
         {stats.map((state, index) => (
            <li
               key={index}
               className={` cursor-pointer w-[270px] h-[230px] rounded border flex justify-center items-center flex-col ${
                  active === index ? 'bg-brandRed text-white' : ''
               }`}
               onClick={() =>
                  setActive((cur) => (cur === index ? null : index))
               }
            >
               <div
                  className={`mb-5 bg-gray-200 w-24 h-24 flex justify-center items-center rounded-full ${
                     active === index ? ' bg-opacity-40' : ''
                  }`}
               >
                  <div
                     className={`bg-black w-[70px] h-[70px] flex justify-center items-center rounded-full
                    ${active === index ? 'text-black bg-white' : 'text-white'}`}
                  >
                     {state.icon}
                  </div>
               </div>
               <div className="mb-3 font-bold text-[32px]">{state.value}</div>
               <div className="">{state.label}</div>
            </li>
         ))}
      </ul>
   );
}

export default SiteStats;

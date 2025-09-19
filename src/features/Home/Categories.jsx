import { AiOutlineCamera, AiOutlineMobile } from 'react-icons/ai';
import Categorie from './Categorie';
import InfoCard from './InfoCard';
import InfoCardHeader from './InfoCardHeader';
import PaginationButtons from './PaginationButtons';
import { HiDesktopComputer } from 'react-icons/hi';
import { MdWatch } from 'react-icons/md';
import { FiHeadphones } from 'react-icons/fi';
import { FaGamepad } from 'react-icons/fa';
import { useState } from 'react';

const iconsStyles = `text-5xl  font-light opacity-80 `;

function Categories() {
   const [activeCategorie, setActiveCategorie] = useState(null);

   const CategoriesList = [
      { name: 'Phones', icon: <AiOutlineMobile className={iconsStyles} /> },
      {
         name: 'Computers',
         icon: <HiDesktopComputer className={iconsStyles} />,
      },
      { name: 'SmartWatch', icon: <MdWatch className={iconsStyles} /> },
      { name: 'Camera', icon: <AiOutlineCamera className={iconsStyles} /> },
      {
         name: 'HeadPhones',
         icon: <FiHeadphones className={iconsStyles} />,
      },
      { name: 'Gaming', icon: <FaGamepad className={iconsStyles} /> },
   ];

   function onGoRight(e) {
      e.stopPropagation();

      activeCategorie < CategoriesList.length - 1
         ? setActiveCategorie((cur) => cur + 1)
         : setActiveCategorie(0);
   }
   function onGoLeft(e) {
      e.stopPropagation();

      activeCategorie > 0
         ? setActiveCategorie((cur) => cur - 1)
         : setActiveCategorie(CategoriesList.length - 1);
   }
   function OnPickCat(index) {
      setActiveCategorie(index);
   }

   return (
      <>
         <InfoCard text="Categories" full={true}>
            <InfoCardHeader>Browse By Category</InfoCardHeader>
            <PaginationButtons
               onGoRight={onGoRight}
               onGoLeft={onGoLeft}
               catog={true}
            />
         </InfoCard>

         <ul className="flex gap-9 items-center font-extralight flex-wrap mx-auto justify-center">
            {CategoriesList.map((cat, index) => (
               <Categorie
                  cat={cat}
                  index={index}
                  key={index}
                  OnPickCat={OnPickCat}
                  activeCategorie={activeCategorie}
               />
            ))}
         </ul>

         <hr className="mt-[70px] text-black border" />
      </>
   );
}

export default Categories;

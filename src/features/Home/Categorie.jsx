function Categorie({ cat, OnPickCat, index, activeCategorie }) {
   const { icon, name } = cat;
   return (
      <li
         className={`flex flex-col items-center border-2 p-4 w-[170px] h-[145px] justify-center gap-4 hover:border-brandRed rounded cursor-pointer ${
            activeCategorie === index ? 'bg-brandRed text-white' : ''
         } `}
         onClick={() => OnPickCat(index)}
      >
         <span>{icon}</span>
         <span className="text-base font-light">{name}</span>
      </li>
   );
}

export default Categorie;

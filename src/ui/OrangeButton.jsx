function OrangeButton({
   children,
   onClick,
   notOrange,
   styles,
   small,
   disabled,
}) {
   return (
      <button
         disabled={disabled}
         onClick={onClick}
         className={`${
            notOrange
               ? '${bg-notOrange } text-black '
               : 'bg-brandRed text-white lg:hover:border-brandRed'
         } ${
            small ? 'py-[10px] px-12' : 'py-4 px-12'
         } rounded lg:hover:text-black lg:hover:bg-gray-100  transition-all  duration-300 ${styles} border max-xs:text-sm max-xs:py-[10px] max-xs:px-[20px]`}
      >
         {children}
      </button>
   );
}

export default OrangeButton;

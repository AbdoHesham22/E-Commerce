function UpArrow() {
   return (
      <button className="absolute bottom-[-100px] max-sm:mb-20 max-lg:mb-[90px]   max-sm:right-4  right-0 cursor-pointer ">
         <svg
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            width="46"
            height="46"
            viewBox="0 0 46 46"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
         >
            <circle
               cx="23"
               cy="23"
               r="23"
               transform="rotate(-90 23 23)"
               fill="#f5f5f5"
            />
            <path
               d="M23 31V15M16 22L23 15L30 22"
               stroke="black"
               stroke-width="2"
               stroke-linecap="round"
               stroke-linejoin="round"
            />
         </svg>
      </button>
   );
}

export default UpArrow;

function Spinner({ screen }) {
   return (
      <div
         className={`flex justify-center items-center ${
            screen ? ' h-screen' : 'h-full'
         }`}
      >
         <div className=" border-[7px] border-t-[rgba(219,68,68,0.6)] border-brandRed rounded-full animate-spin  w-16 h-16"></div>
      </div>
   );
}

export default Spinner;

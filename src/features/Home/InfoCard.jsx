function InfoCard({ full, children, text }) {
   return (
      <div
         className={`${full ? 'w-[calc(100%)]' : 'w-[calc(100%-40px)]'}  mb-5`}
      >
         <div className="flex items-center gap-[10px]">
            <span className="w-5 h-10 bordor-1 rounded bg-brandRed"></span>{' '}
            <span className="text-brandRed  font-semibold">{text}</span>
         </div>
         <div className={`flex items-end justify-between ${full && 'mt-5'}`}>
            {children}
         </div>
      </div>
   );
}

export default InfoCard;

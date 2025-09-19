import { useFormContext } from 'react-hook-form';

function CheckOutForm() {
   const { register, formState } = useFormContext();
   const errors = formState.errors;
   return (
      <form className="">
         <div className="max-w-[480px] flex flex-col gap-10 ">
            <div className=" w-full">
               <label className=" text-gray-400">
                  First Name<span className=" text-brandRed">*</span>
               </label>
               <input
                  className=" bg-gray-100 w-full  px-4 py-4 rounded mt-2 focus:outline-none "
                  type="text"
                  {...register('firstName', { required: 'Name is required' })}
               />
               <p className=" text-sm text-brandRed">
                  {errors?.firstName?.message && errors?.firstName?.message}
               </p>
            </div>

            <div className=" w-full">
               <label className=" text-gray-400">
                  Company Name<span className=" text-brandRed">*</span>
               </label>
               <input
                  className=" bg-gray-100 w-full  px-4 py-4 rounded mt-2 focus:outline-none placeholder:text-brandRed"
                  type="text"
                  {...register('companyName', {
                     required: 'Company Name is required',
                  })}
               />
               <p className=" text-sm text-brandRed">
                  {errors?.companyName?.message && errors?.companyName?.message}
               </p>
            </div>
            <div className=" w-full">
               <label className=" text-gray-400">
                  Street Address<span className=" text-brandRed">*</span>
               </label>
               <input
                  className=" bg-gray-100 w-full  px-4 py-4 rounded mt-2 focus:outline-none placeholder:text-brandRed"
                  type="text"
                  {...register('address', { required: 'Address is required' })}
               />
               <p className=" text-sm text-brandRed">
                  {errors?.address?.message && errors?.address?.message}
               </p>
            </div>
            <div className=" w-full">
               <label className=" text-gray-400">
                  Apartment, floor, etc. (optional)
                  <span className=" text-brandRed">*</span>
               </label>
               <input
                  className=" bg-gray-100 w-full  px-4 py-4 rounded mt-2 focus:outline-none"
                  type="text"
                  {...register('apartmentAddress')}
               />
            </div>
            <div className=" w-full">
               <label className=" text-gray-400">
                  Town/City<span className=" text-brandRed">*</span>
               </label>
               <input
                  className=" bg-gray-100 w-full  px-4 py-4 rounded mt-2 focus:outline-none placeholder:text-brandRed"
                  type="text"
                  {...register('city', { required: 'City name is required' })}
               />
               <p className=" text-sm text-brandRed">
                  {errors?.city?.message && errors?.city?.message}
               </p>
            </div>
            <div className=" w-full">
               <label className=" text-gray-400">
                  Phone Number<span className=" text-brandRed">*</span>
               </label>
               <input
                  className=" bg-gray-100 w-full px-4 py-4 rounded mt-2 focus:outline-none placeholder:text-brandRed"
                  type="text"
                  {...register('phoneNumber', {
                     required: 'phoneNumber name is required',
                  })}
               />
               <p className=" text-sm text-brandRed">
                  {errors?.phoneNumber?.message && errors?.phoneNumber?.message}
               </p>
            </div>
            <div className=" w-full">
               <label className=" text-gray-400">
                  Email Address<span className=" text-brandRed">*</span>
               </label>
               <input
                  className=" bg-gray-100 w-full  px-4 py-4 rounded mt-2 focus:outline-none placeholder:text-brandRed"
                  type="email"
                  {...register('email', {
                     required: 'Email name is required',
                     pattern: {
                        value: /^[^@]+@[^@]+\.[^@]+$/,
                        message: 'Invalid email format',
                     },
                  })}
               />
               <p className=" text-sm text-brandRed">
                  {errors?.email?.message && errors?.email?.message}
               </p>
            </div>
         </div>
      </form>
   );
}

export default CheckOutForm;

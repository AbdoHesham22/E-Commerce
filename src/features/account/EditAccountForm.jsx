import { useState } from 'react';
import OrangeButton from '../../ui/OrangeButton';
import useUpdateUser from './useUpdateUser';
import { useUser } from '../../authentication/AuthContext';
import { useNavigate } from 'react-router-dom';

function EditAccountForm() {
   const navigate = useNavigate();
   const [name, setName] = useState('');
   const { updateUser, isPending } = useUpdateUser();
   const { user } = useUser();

   function handleSubmit(e) {
      e.preventDefault();
      updateUser(name);
      setName('');
   }
   return (
      <div className=" h-full max-w-full flex justify-center items-center  relative ">
         <p className=" absolute  top-16 right-0 text-sm font-normal">
            Welcome! <span className="text-brandRed">{user.displayName}</span>
         </p>
         <form
            className=" max-w-[900px] w-full shadow-md shadow-black/5 rounded-lg p-20 "
            onSubmit={handleSubmit}
         >
            <div className=" ">
               <div className=" flex items-center gap-5 max-sm:gap-0 max-sm:justify-between">
                  <label className=" text-base max-md:text-sm font-normal">
                     Your Name
                  </label>
                  <input
                     disabled={isPending}
                     placeholder="ENTER YOUR NAME"
                     className=" px-4 py-[13px] max-md:w-[70%] max-sm:placeholder:text-sm max-sm:w-[60%] w-[80%] bg-gray-100 disabled:bg-gray-200 rounded mt-2  focus:outline-none"
                     onChange={(e) => setName(e.target.value)}
                     value={name}
                  />
               </div>

               {/* <div className=" w-1/2">
                  <label className=" text-base font-normal">Last Name</label>
                  <input
                     placeholder="Hesham"
                     className=" px-4 py-[13px] w-full bg-gray-100 rounded mt-2 focus:outline-none"
                  />
               </div> */}
            </div>

            {/* <div className=" flex items-center gap-12 mt-6">
               <div className=" w-1/2">
                  <label className=" text-base font-normal">Email</label>
                  <input
                     placeholder="example@gmail.com"
                     className=" px-4 py-[13px] w-full bg-gray-100 rounded mt-2 focus:outline-none"
                  />
               </div>

               <div className=" w-1/2">
                  <label className=" block text-base font-normal">Adress</label>
                  <input
                     placeholder="Cairo, Egypt"
                     className=" px-4 py-[13px] w-full bg-gray-100 rounded mt-2 focus:outline-none"
                  />
               </div>
            </div> */}

            {/* <div className=" mt-6">
               <label className=" text-base font-normal">
                  Password Changes
               </label>
               <input
                  placeholder="Current password"
                  className=" px-4 py-[13px] w-full bg-gray-100 rounded mt-2 focus:outline-none"
               />

               <input
                  placeholder="Current password"
                  className=" px-4 py-[13px] w-full bg-gray-100 rounded mt-4 focus:outline-none"
               />

               <input
                  placeholder="Current password"
                  className=" px-4 py-[13px] w-full bg-gray-100 rounded mt-4 focus:outline-none"
               />
            </div> */}

            <div className=" mt-10 flex md:gap-3 flex-col-reverse max-md:gap-5 ">
               <div className="">
                  <OrangeButton
                     styles={'w-full'}
                     onClick={() => navigate('/orders')}
                  >
                     My Orders
                  </OrangeButton>
               </div>
               <div className="ml-auto flex max-md:flex-col max-md:ml-0  gap-5">
                  <OrangeButton notOrange={'transparent'}>Cancel</OrangeButton>
                  <OrangeButton>Save Changes</OrangeButton>
               </div>
            </div>
         </form>
      </div>
   );
}

export default EditAccountForm;

import EditAccountForm from '../features/account/EditAccountForm';
import PageWrapper from '../ui/PageWrapper';

function Account() {
   return (
      <PageWrapper>
         <div className=" max-w-[1200px] mx-auto h-screen flex items-center justify-center max-lg:px-3">
            <EditAccountForm />
         </div>
      </PageWrapper>
   );
}

export default Account;

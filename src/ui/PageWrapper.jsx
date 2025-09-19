import { useEffect } from 'react';

function PageWrapper({ children }) {
   useEffect(() => {
      window.scrollTo({ top: 0 });
   }, []);
   return <div className="animate-fade-in h-full ">{children}</div>;
}

export default PageWrapper;

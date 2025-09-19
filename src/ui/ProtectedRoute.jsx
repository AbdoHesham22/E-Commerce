import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../authentication/AuthContext';
import Spinner from './Spinner';

function ProtectedRoute({ children }) {
   const { user, loading } = useUser();
   const navigate = useNavigate();

   useEffect(() => {
      if (!user && !loading) navigate('/signup', { replace: true });
   }, [user, navigate, loading]);

   if (loading) return <Spinner screen={true} />;

   if (user) {
      return children;
   }
}

export default ProtectedRoute;

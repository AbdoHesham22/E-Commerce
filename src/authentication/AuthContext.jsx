import {
   createContext,
   useContext,
   useEffect,
   useReducer,
   useState,
} from 'react';
import { checkAuthState } from '../services/authApi';

const UserContext = createContext();

function UserProvider({ children }) {
   const [user, setUser] = useState(null);
   const [loading, setLoading] = useState(true);
   useEffect(() => {
      const unSubscribe = checkAuthState(setUser, setLoading);
      return () => unSubscribe();
   }, []);

   return (
      <UserContext.Provider value={{ user, loading }}>
         {children}
      </UserContext.Provider>
   );
}

function useUser() {
   const context = useContext(UserContext);

   if (context === undefined)
      throw new Error('UserContext was used outside of the UserProvider');

   return context;
}

export { UserProvider, useUser };

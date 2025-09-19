import {
   onAuthStateChanged,
   signInWithEmailAndPassword,
   createUserWithEmailAndPassword,
   updateProfile,
   signOut,
} from 'firebase/auth';
import { auth } from '../firebase';

export async function signIn({ email, password }) {
   try {
      const data = await signInWithEmailAndPassword(auth, email, password);
      return data;
   } catch (err) {
      throw new Error('Provided email or password was incorrect');
   }
}

export const checkAuthState = (setUser, setLoading) =>
   onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
   });

export async function signUp({ email, password }) {
   try {
      const data = await createUserWithEmailAndPassword(auth, email, password);
      return data;
   } catch (err) {
      console.error(err.code);
      if (err.code === 'auth/email-already-in-use')
         throw new Error('This email is already in use');

      if (err.code === 'auth/invalid-email')
         throw new Error('Please enter a valid email address');

      if (err.code === 'auth/weak-password')
         throw new Error(
            'Password is to weak. It should be at least 6 characters.'
         );

      if (err.code === 'auth/operation-not-allowed')
         throw new Error(
            'Sign up is currently disabled. Please try again later.'
         );

      if (err.code === 'auth/internal-error')
         throw new Error(
            'An unexpected error occurred. Please try again later.'
         );

      if (err.code === 'auth/network-request-failed')
         throw new Error('Network error. Please check your connection.');
   }
}

export async function updateUser(name) {
   const user = auth.currentUser;

   if (user) {
      try {
         await updateProfile(user, {
            displayName: name,
         });

         return user;
      } catch (err) {
         throw new Error(`Failed update user informations`);
      }
   }
}

export async function logOut() {
   try {
      const res = await signOut(auth);
   } catch (err) {
      throw new Error(err);
   }
}

// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
   apiKey: 'AIzaSyAEFD7NBl72PNUc0ed0-ujVLjml73_OXro',
   authDomain: 'e-commerce-9c188.firebaseapp.com',
   databaseURL: 'https://e-commerce-9c188-default-rtdb.firebaseio.com',
   projectId: 'e-commerce-9c188',
   storageBucket: 'e-commerce-9c188.firebasestorage.app',
   messagingSenderId: '966958666782',
   appId: '1:966958666782:web:bb9040e8f6eb659a71ca0f',
   measurementId: 'G-SY8HR183C9',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

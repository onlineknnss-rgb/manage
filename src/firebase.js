import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const config = {
            apiKey: "AIzaSyBHVPqkTuuCimLonuTxLZQK8unY4WRhzdk",
            authDomain: "kandapara-nn-secondary-school.firebaseapp.com",
            databaseURL: "https://kandapara-nn-secondary-school-default-rtdb.asia-southeast1.firebasedatabase.app",
            projectId: "kandapara-nn-secondary-school",
            storageBucket: "kandapara-nn-secondary-school.firebasestorage.app",
            messagingSenderId: "198770100175",
            appId: "1:198770100175:web:f4713f76484650566534ba"
        };
const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getDatabase(app);

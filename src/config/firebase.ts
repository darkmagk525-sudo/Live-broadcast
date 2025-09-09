import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// Initialize Firebase safely to avoid crashing when env vars are missing
const isEnvConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);

let app: ReturnType<typeof initializeApp> | undefined;

try {
  if (isEnvConfigured) {
    app = initializeApp(firebaseConfig);
  } else {
    // eslint-disable-next-line no-console
    console.warn('Firebase env vars are missing. Fill .env to enable Firebase.');
  }
} catch (error) {
  // eslint-disable-next-line no-console
  console.error('Failed to initialize Firebase:', error);
}

// Initialize Firebase services only if app is ready
export const auth = app ? getAuth(app) : (undefined as any);
export const db = app ? getFirestore(app) : (undefined as any);
export const storage = app ? getStorage(app) : (undefined as any);

export const firebaseReady = Boolean(app);

export default app as any;

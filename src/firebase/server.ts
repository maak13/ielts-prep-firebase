'use server';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, signInWithCustomToken } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { headers } from 'next/headers';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (!getApps().length) {
    let firebaseApp;
    try {
      firebaseApp = initializeApp();
    } catch (e) {
      if (process.env.NODE_ENV === "production") {
        console.warn('Automatic initialization failed. Falling back to firebase config object.', e);
      }
      firebaseApp = initializeApp(firebaseConfig);
    }
    return getSdks(firebaseApp);
  }
  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  const auth = getAuth(firebaseApp);
  const idToken = headers().get('X-Firebase-AppCheck');

  if (idToken && !auth.currentUser) {
    // We need to sign in with a custom token to get a user object.
    // This is a server-side operation and does not affect the client's auth state.
    signInWithCustomToken(auth, idToken).catch(err => {
      console.error("Error signing in with custom token:", err);
    });
  }
  
  return {
    firebaseApp,
    auth,
    firestore: getFirestore(firebaseApp)
  };
}

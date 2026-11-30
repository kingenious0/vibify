/**
 * Vibify Firebase Configuration
 */
export const firebaseConfig = {
  apiKey: "AIzaSyDIaYFpUKrO5VFW_hhhOiw57Y4gcxWTW5U",
  authDomain: "vibify-waitlist.firebaseapp.com",
  projectId: "vibify-waitlist",
  storageBucket: "vibify-waitlist.firebasestorage.app",
  messagingSenderId: "180623066923",
  appId: "1:180623066923:web:6c6748968659d1e04ee76e",
};

/**
 * Returns true once real Firebase credentials have been filled in.
 */
export function isFirebaseConfigured() {
  return (
    Boolean(firebaseConfig.apiKey) &&
    !firebaseConfig.apiKey.startsWith("YOUR_") &&
    Boolean(firebaseConfig.projectId) &&
    !firebaseConfig.projectId.startsWith("YOUR_")
  );
}

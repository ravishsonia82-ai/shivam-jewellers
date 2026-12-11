import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth'

/**
 * Firebase (Authentication) setup.
 *
 * These values are the public Firebase *web* config (not secrets); they are
 * safe to ship in the client bundle. Env vars can still override them.
 * The admin logs in with email + password via Firebase Auth.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyACnL4IrT4SaqzhjwWHHOW2xVP7-GEZfLU',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'shivam-jewellers-844aa.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'shivam-jewellers-844aa',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'shivam-jewellers-844aa.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '192449781352',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:192449781352:web:66f07f98957cb4a92be5dd',
}

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)

const USER_KEY = 'shivam_admin_user'

export const getAdminUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const setAdminUser = (user) => {
  localStorage.setItem(USER_KEY, JSON.stringify({ email: user.email, uid: user.uid }))
}

export const clearAdminUser = () => localStorage.removeItem(USER_KEY)

export const signInAdmin = (email, password) => signInWithEmailAndPassword(auth, email, password)

export const signOutAdmin = () => signOut(auth)

import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth'

/**
 * Firebase (Authentication) setup.
 * Config is read from env vars – see `.env` / `.env.example`.
 * The admin logs in with email + password via Firebase Auth.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_FIREBASE_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_FIREBASE_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
}

export const isFirebaseConfigured = Boolean(
  import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_PROJECT_ID
)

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

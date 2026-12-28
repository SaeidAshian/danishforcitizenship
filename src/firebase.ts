import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc, Timestamp } from 'firebase/firestore'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const firebaseConfigured = Object.values(firebaseConfig).every(Boolean)

let app: ReturnType<typeof initializeApp> | undefined
let auth: ReturnType<typeof getAuth> | undefined
let db: ReturnType<typeof getFirestore> | undefined

if (firebaseConfigured) {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)
}

export async function signIn() {
  if (!auth) throw new Error('Firebase is not configured.')
  await signInWithPopup(auth, new GoogleAuthProvider())
}

export async function syncProgress(localProgress: Record<string, unknown>) {
  if (!auth?.currentUser || !db) return
  const ref = doc(db, 'users', auth.currentUser.uid, 'app', 'progress')
  const remote = await getDoc(ref)
  const remoteData = remote.data()
  const localUpdated = Number(localProgress.updatedAt || 0)
  const remoteUpdated = remoteData?.updatedAt instanceof Timestamp ? remoteData.updatedAt.toMillis() : 0
  if (!remote.exists() || localUpdated >= remoteUpdated) {
    await setDoc(ref, { ...localProgress, updatedAt: serverTimestamp() })
  } else {
    localStorage.setItem('dansk-progress', JSON.stringify(remoteData))
  }
}

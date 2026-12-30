import { initializeApp } from 'firebase/app'
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut, onAuthStateChanged, type User } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc, Timestamp } from 'firebase/firestore'
import { enableIndexedDbPersistence, getFirestore } from 'firebase/firestore'
import { mergeProgress, type ProgressData } from './progress'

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
export let auth: ReturnType<typeof getAuth> | undefined
let db: ReturnType<typeof getFirestore> | undefined

if (firebaseConfigured) {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)
  enableIndexedDbPersistence(db).catch(() => undefined)
}

export async function signIn() {
  if (!auth) throw new Error('Firebase is not configured.')
  await signInWithPopup(auth, new GoogleAuthProvider())
}

export async function registerWithEmail(email: string, password: string) {
  if (!auth) throw new Error('Firebase is not configured.')
  await createUserWithEmailAndPassword(auth, email, password)
}

export async function signInWithEmail(email: string, password: string) {
  if (!auth) throw new Error('Firebase is not configured.')
  await signInWithEmailAndPassword(auth, email, password)
}

export async function signOutUser() {
  if (!auth) throw new Error('Firebase is not configured.')
  await signOut(auth)
}

export function observeUser(callback: (user: User | null) => void) {
  if (!auth) {
    callback(null)
    return () => undefined
  }
  return onAuthStateChanged(auth, callback)
}

export async function syncProgress(localProgress: Record<string, unknown>) {
  if (!auth?.currentUser || !db) return
  const ref = doc(db, 'users', auth.currentUser.uid, 'app', 'progress')
  const remote = await getDoc(ref)
  const remoteData = remote.data()
  const remoteUpdated = remoteData?.updatedAt instanceof Timestamp ? remoteData.updatedAt.toMillis() : 0
  const localData = localProgress as ProgressData
  const remotePlain = remote.exists()
    ? { ...(remoteData as ProgressData), updatedAt: remoteUpdated } as ProgressData
    : {} as ProgressData
  const merged = mergeProgress(localData, remotePlain)
  const localAccountData: Record<string,string> = {}
  Object.keys(localStorage).forEach(key => {
    if (key === 'dansk-review' || key === 'dansk-current-day' || key.startsWith('dansk-answers-') || key.startsWith('writing-draft-') || key.startsWith('writing-plan-') || key.startsWith('dansk-timer-')) {
      const value = localStorage.getItem(key)
      if (value !== null) localAccountData[key] = value
    }
  })
  const localAccountUpdated = Number(localStorage.getItem('dansk-account-data-updated-at')) || Number(localProgress.updatedAt) || 0
  const remoteAccountData = (remoteData?.accountData || {}) as Record<string,string>
  const remoteAccountUpdated = Number(remoteData?.accountDataUpdatedAt) || 0
  const chosenAccountData = localAccountUpdated >= remoteAccountUpdated ? localAccountData : remoteAccountData
  Object.entries(chosenAccountData).forEach(([key,value]) => localStorage.setItem(key,value))
  await setDoc(ref, { ...merged, accountData: chosenAccountData, accountDataUpdatedAt: Math.max(localAccountUpdated, remoteAccountUpdated), updatedAt: serverTimestamp() })
  localStorage.setItem('dansk-progress', JSON.stringify(merged))
}

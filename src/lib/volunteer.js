import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase.js'

const VOLUNTEER_COLLECTION = 'volunteers_tmc_2026'

export async function submitVolunteer(values) {
  await addDoc(collection(db, VOLUNTEER_COLLECTION), {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    createdAt: serverTimestamp(),
  })
}

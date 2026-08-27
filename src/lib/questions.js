import { addDoc, collection, doc, serverTimestamp, updateDoc } from 'firebase/firestore'
import { db } from './firebase.js'

const QUESTION_COLLECTION = 'questions_tmc_2026'

export async function submitQuestion(values) {
  await addDoc(collection(db, QUESTION_COLLECTION), {
    anonymous: values.anonymous,
    displayName: values.anonymous ? '' : values.displayName.trim(),
    question: values.question.trim(),
    category: values.category,
    otherCategory: values.category === 'Other' ? values.otherCategory.trim() : '',
    answered: false,
    createdAt: serverTimestamp(),
  })
}

export async function setQuestionAnswered(id, answered) {
  await updateDoc(doc(db, QUESTION_COLLECTION, id), { answered })
}

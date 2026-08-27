import { useEffect, useMemo, useState } from 'react'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../../lib/firebase.js'
import { setQuestionAnswered } from '../../lib/questions.js'
import '../v3.css'
import './RSVPListV3.css'
import './QuestionsHiddenV3.css'

const QUESTION_COLLECTION = 'questions_tmc_2026'

const CATEGORIES = [
  'Faith',
  'Vision',
  'Identity / Purpose',
  'Relationships',
  'Grit / Drive',
  'Values',
  'Other',
  'Irrelevant',
]

// Unlisted admin view — not linked from anywhere in the site's nav or
// footer on purpose (see main.jsx). Anyone with the URL and the public
// Firebase config could still hit Firestore directly, so this is
// obscurity, not access control; don't put anything here you'd mind a
// determined visitor seeing.
export default function QuestionsHiddenV3() {
  const [entries, setEntries] = useState(null)
  const [error, setError] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState('All')

  useEffect(() => {
    document.title = 'Questions · The Moisture Conference'

    const q = query(collection(db, QUESTION_COLLECTION), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setEntries(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
      },
      (err) => setError(err.message),
    )

    return unsubscribe
  }, [])

  const filtered = useMemo(() => {
    if (!entries) return entries
    const scoped =
      categoryFilter === 'All' ? entries : entries.filter((entry) => entry.category === categoryFilter)
    // Answered questions sink to the bottom so the list stays focused on
    // what still needs a response; order is otherwise unchanged (newest first).
    return [...scoped].sort((a, b) => (a.answered === b.answered ? 0 : a.answered ? 1 : -1))
  }, [entries, categoryFilter])

  async function toggleAnswered(entry) {
    try {
      await setQuestionAnswered(entry.id, !entry.answered)
    } catch (err) {
      console.error('Failed to update answered state:', err)
    }
  }

  return (
    <div className="v3-page v3-rsvp-list-page" data-theme="light">
      <div className="v3-rsvp-list-container">
        <header className="v3-rsvp-list-head">
          <p className="v3-eyebrow">
            <span className="v3-eyebrow-dot" />
            Private · Not Linked Anywhere
          </p>
          <h1>What people are asking.</h1>
          <p className="v3-rsvp-list-count">
            {entries === null ? '—' : entries.length}
            <span> {entries?.length === 1 ? 'question has' : 'questions have'} come in</span>
          </p>
        </header>

        {entries !== null && entries.length > 0 && (
          <div className="v3-questions-filter">
            <label htmlFor="v3-questions-category">Filter by category</label>
            <select
              id="v3-questions-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All categories</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        )}

        {error && (
          <div className="v3-rsvp-list-state v3-rsvp-list-error">
            Couldn&rsquo;t load questions: {error}
          </div>
        )}

        {!error && entries === null && (
          <div className="v3-rsvp-list-state">Loading&hellip;</div>
        )}

        {!error && entries !== null && entries.length === 0 && (
          <div className="v3-rsvp-list-state">No questions yet.</div>
        )}

        {!error && filtered !== null && filtered.length === 0 && entries.length > 0 && (
          <div className="v3-rsvp-list-state">No questions in this category.</div>
        )}

        {!error && filtered !== null && filtered.length > 0 && (
          <div className="v3-bezel v3-rsvp-list-card">
            <div className="v3-bezel-core v3-rsvp-list-core">
              <table className="v3-rsvp-list-table v3-questions-table">
                <thead>
                  <tr>
                    <th>Answered</th>
                    <th>Question</th>
                    <th>Asked By</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((entry) => (
                    <tr key={entry.id} className={entry.answered ? 'v3-questions-row-answered' : ''}>
                      <td data-label="Answered">
                        <input
                          type="checkbox"
                          checked={Boolean(entry.answered)}
                          onChange={() => toggleAnswered(entry)}
                          aria-label={`Mark question ${entry.answered ? 'unanswered' : 'answered'}`}
                        />
                      </td>
                      <td data-label="Question" className="v3-questions-cell">
                        {entry.question}
                      </td>
                      <td data-label="Asked By">
                        {entry.anonymous || !entry.displayName ? 'Anonymous' : entry.displayName}
                      </td>
                      <td data-label="Category">
                        {entry.category === 'Other' && entry.otherCategory
                          ? `Other — ${entry.otherCategory}`
                          : entry.category}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

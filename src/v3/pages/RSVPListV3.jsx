import { useEffect, useState } from 'react'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../../lib/firebase.js'
import '../v3.css'
import './RSVPListV3.css'

const RSVP_COLLECTION = 'rsvp_tmc_2026'

function formatWhen(timestamp) {
  if (!timestamp?.toDate) return '—'
  return timestamp.toDate().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

// Unlisted admin view — not linked from anywhere in the site's nav or
// footer on purpose (see main.jsx). Anyone with the URL and the public
// Firebase config could still hit Firestore directly, so this is
// obscurity, not access control; don't put anything here you'd mind a
// determined visitor seeing.
export default function RSVPListV3() {
  const [entries, setEntries] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    document.title = 'Registrations · The Moisture Conference'

    const q = query(collection(db, RSVP_COLLECTION), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setEntries(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
      },
      (err) => setError(err.message),
    )

    return unsubscribe
  }, [])

  return (
    <div className="v3-page v3-rsvp-list-page" data-theme="light">
      <div className="v3-rsvp-list-container">
        <header className="v3-rsvp-list-head">
          <p className="v3-eyebrow">
            <span className="v3-eyebrow-dot" />
            Private · Not Linked Anywhere
          </p>
          <h1>Who&rsquo;s coming.</h1>
          <p className="v3-rsvp-list-count">
            {entries === null ? '—' : entries.length}
            <span> {entries?.length === 1 ? 'person has' : 'people have'} registered so far</span>
          </p>
        </header>

        {error && (
          <div className="v3-rsvp-list-state v3-rsvp-list-error">
            Couldn&rsquo;t load registrations: {error}
          </div>
        )}

        {!error && entries === null && (
          <div className="v3-rsvp-list-state">Loading&hellip;</div>
        )}

        {!error && entries !== null && entries.length === 0 && (
          <div className="v3-rsvp-list-state">No registrations yet.</div>
        )}

        {!error && entries !== null && entries.length > 0 && (
          <div className="v3-bezel v3-rsvp-list-card">
            <div className="v3-bezel-core v3-rsvp-list-core">
              <table className="v3-rsvp-list-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Region</th>
                    <th>Registered</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <tr key={entry.id}>
                      <td data-label="Name">{entry.fullName}</td>
                      <td data-label="Email">{entry.email}</td>
                      <td data-label="Phone">{entry.phone}</td>
                      <td data-label="Region">
                        {entry.region === 'Other' ? entry.otherRegion : entry.region}
                      </td>
                      <td data-label="Registered">{formatWhen(entry.createdAt)}</td>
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

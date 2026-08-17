import { useEffect, useState } from 'react'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../../lib/firebase.js'
import '../v3.css'
import './RSVPListV3.css'

function formatWhen(timestamp) {
  if (!timestamp?.toDate) return '—'
  return timestamp.toDate().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function useCollectionList(name) {
  const [entries, setEntries] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const q = query(collection(db, name), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setEntries(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
      },
      (err) => setError(err.message),
    )

    return unsubscribe
  }, [name])

  return { entries, error }
}

function ListSection({ title, entries, error, emptyMessage, errorPrefix, columns }) {
  return (
    <section className="v3-rsvp-list-section">
      <h2>{title}</h2>
      <p className="v3-rsvp-list-count">
        {entries === null ? '—' : entries.length}
        <span> {entries?.length === 1 ? 'person has' : 'people have'} registered so far</span>
      </p>

      {error && (
        <div className="v3-rsvp-list-state v3-rsvp-list-error">
          {errorPrefix}: {error}
        </div>
      )}

      {!error && entries === null && (
        <div className="v3-rsvp-list-state">Loading&hellip;</div>
      )}

      {!error && entries !== null && entries.length === 0 && (
        <div className="v3-rsvp-list-state">{emptyMessage}</div>
      )}

      {!error && entries !== null && entries.length > 0 && (
        <div className="v3-bezel v3-rsvp-list-card">
          <div className="v3-bezel-core v3-rsvp-list-core">
            <table className="v3-rsvp-list-table">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.label}>{col.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id}>
                    {columns.map((col) => (
                      <td key={col.label} data-label={col.label}>
                        {col.render(entry)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}

const RSVP_COLUMNS = [
  { label: 'Name', render: (e) => e.fullName },
  { label: 'Email', render: (e) => e.email },
  { label: 'Phone', render: (e) => e.phone },
  { label: 'Region', render: (e) => (e.region === 'Other' ? e.otherRegion : e.region) },
  { label: 'Registered', render: (e) => formatWhen(e.createdAt) },
]

const VOLUNTEER_COLUMNS = [
  { label: 'Name', render: (e) => e.fullName },
  { label: 'Email', render: (e) => e.email },
  { label: 'Phone', render: (e) => e.phone },
  { label: 'Registered', render: (e) => formatWhen(e.createdAt) },
]

// Unlisted admin view — not linked from anywhere in the site's nav or
// footer on purpose (see main.jsx). Anyone with the URL and the public
// Firebase config could still hit Firestore directly, so this is
// obscurity, not access control; don't put anything here you'd mind a
// determined visitor seeing.
export default function RSVPListV3() {
  const rsvps = useCollectionList('rsvp_tmc_2026')
  const volunteers = useCollectionList('volunteers_tmc_2026')

  useEffect(() => {
    document.title = 'Registrations · The Moisture Conference'
  }, [])

  return (
    <div className="v3-page v3-rsvp-list-page" data-theme="light">
      <div className="v3-rsvp-list-container">
        <header className="v3-rsvp-list-head">
          <p className="v3-eyebrow">
            <span className="v3-eyebrow-dot" />
            Private · Not Linked Anywhere
          </p>
          <h1>The numbers.</h1>
        </header>

        <ListSection
          title="Who’s coming."
          entries={rsvps.entries}
          error={rsvps.error}
          emptyMessage="No registrations yet."
          errorPrefix="Couldn’t load registrations"
          columns={RSVP_COLUMNS}
        />

        <ListSection
          title="Who’s volunteering."
          entries={volunteers.entries}
          error={volunteers.error}
          emptyMessage="No volunteers yet."
          errorPrefix="Couldn’t load volunteers"
          columns={VOLUNTEER_COLUMNS}
        />
      </div>
    </div>
  )
}

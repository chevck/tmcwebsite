import { useEffect, useState } from 'react'
import { IconClose, IconMail } from './icons.jsx'
import './EventNotice.css'

const SEEN_KEY = 'event-notice-seen'

export default function EventNotice() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (window.localStorage.getItem(SEEN_KEY)) return
    const timer = window.setTimeout(() => setOpen(true), 500)
    return () => window.clearTimeout(timer)
  }, [])

  function dismiss() {
    window.localStorage.setItem(SEEN_KEY, '1')
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="event-notice-overlay" onClick={dismiss}>
      <div className="event-notice-card rise-in" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="event-notice-close" aria-label="Close" onClick={dismiss}>
          <IconClose />
        </button>

        <div className="event-notice-icon">
          <IconMail />
        </div>

        <h3>Check your email.</h3>
        <p>
          If you registered for THE MOISTURE CONFERENCE, we&rsquo;ve sent
          today&rsquo;s venue details to your inbox &mdash; check there
          (and your spam folder) if you haven&rsquo;t seen it.
        </p>

        <button type="button" className="btn btn-primary" onClick={dismiss}>
          Got it
        </button>
      </div>
    </div>
  )
}

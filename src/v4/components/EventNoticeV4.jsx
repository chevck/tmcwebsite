import { useEffect, useState } from 'react'
import { EnvelopeSimple, X } from '@phosphor-icons/react'
import './EventNoticeV4.css'

const SEEN_KEY = 'v4-event-notice-seen'

export default function EventNoticeV4() {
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
    <div className="v4-event-notice-overlay" onClick={dismiss}>
      <div className="v4-frame v4-event-notice-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="v4-event-notice-close" aria-label="Close" onClick={dismiss}>
          <X weight="regular" size={16} />
        </button>

        <div className="v4-event-notice-icon">
          <EnvelopeSimple weight="light" size={22} />
        </div>

        <h3>Check your email.</h3>
        <p>
          If you registered for THE MOISTURE CONFERENCE, we&rsquo;ve sent
          today&rsquo;s venue details to your inbox &mdash; check there
          (and your spam folder) if you haven&rsquo;t seen it.
        </p>

        <button type="button" className="v4-btn v4-btn-primary" onClick={dismiss}>
          Got it
        </button>
      </div>
    </div>
  )
}

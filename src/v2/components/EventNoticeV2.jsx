import { useEffect, useState } from 'react'
import { IconClose, IconMail } from '../../components/icons.jsx'
import './EventNoticeV2.css'

const SEEN_KEY = 'v2-event-notice-seen'

export default function EventNoticeV2() {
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
    <div className="v2-event-notice-overlay" onClick={dismiss}>
      <div className="v2-event-notice-card v2-rise-in" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="v2-event-notice-close" aria-label="Close" onClick={dismiss}>
          <IconClose />
        </button>

        <div className="v2-event-notice-icon">
          <IconMail />
        </div>

        <h3>Check your email.</h3>
        <p>
          If you registered for THE MOISTURE CONFERENCE, we&rsquo;ve sent
          today&rsquo;s venue details to your inbox &mdash; check there
          (and your spam folder) if you haven&rsquo;t seen it.
        </p>

        <button type="button" className="v2-btn v2-btn-coral" onClick={dismiss}>
          Got it
        </button>
      </div>
    </div>
  )
}

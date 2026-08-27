import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { IconClose, IconMail } from '../../components/icons.jsx'
import './EventNoticeV3.css'

const SEEN_KEY = 'v3-event-notice-seen'

export default function EventNoticeV3() {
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="v3-event-notice-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={dismiss}
        >
          <motion.div
            className="v3-bezel v3-event-notice-card"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="v3-bezel-core v3-event-notice-core">
              <button
                type="button"
                className="v3-event-notice-close"
                aria-label="Close"
                onClick={dismiss}
              >
                <IconClose />
              </button>

              <div className="v3-event-notice-icon">
                <IconMail />
              </div>

              <h3>Check your email.</h3>
              <p>
                If you registered for THE MOISTURE CONFERENCE, we&rsquo;ve
                sent today&rsquo;s venue details to your inbox &mdash;
                check there (and your spam folder) if you haven&rsquo;t
                seen it.
              </p>

              <button type="button" className="v3-btn v3-btn-primary" onClick={dismiss}>
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

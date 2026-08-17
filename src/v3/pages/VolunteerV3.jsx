import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Link } from 'react-router-dom'
import { IconArrowUpRight, IconCheck, LogoMark } from '../../components/icons.jsx'
import MagneticButton from '../../components/MagneticButton.jsx'
import AmbientField from '../components/AmbientField.jsx'
import { submitVolunteer } from '../../lib/volunteer.js'
import '../v3.css'
import './VolunteerV3.css'

const THEME_STORAGE_KEY = 'v3-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
  return saved === 'light' ? 'light' : 'dark'
}

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
}

function validate(values) {
  const errors = {}

  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.'

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (!/^[0-9+()\-\s]{7,}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number.'
  }

  return errors
}

export default function VolunteerV3() {
  const [theme] = useState(getInitialTheme)
  const { scrollYProgress } = useScroll()
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    document.title = 'Volunteer · The Moisture Conference'
  }, [])

  function update(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setSubmitError('')

    try {
      await submitVolunteer(values)
      setSubmitted(true)
    } catch (error) {
      console.error('Volunteer submission failed:', error)
      setSubmitError('Something went wrong sending that. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  function reset() {
    setValues(EMPTY_FORM)
    setErrors({})
    setSubmitError('')
    setSubmitted(false)
  }

  return (
    <div className="v3-page v3-volunteer-page" data-theme={theme}>
      <AmbientField progress={scrollYProgress} />
      <div className="v3-volunteer-container">
        <Link to="/" className="v3-volunteer-brand">
          <LogoMark className="v3-volunteer-brand-icon" />
          The Moisture Conference
        </Link>

        <header className="v3-volunteer-head">
          <p className="v3-eyebrow">
            <span className="v3-eyebrow-dot" />
            Serve With Us
          </p>
          <h1>Volunteer with us.</h1>
          <p>
            We couldn&rsquo;t pull this off without hands on the ground. Leave
            your details and we&rsquo;ll reach out with how you can help.
          </p>
        </header>

        <div className="v3-bezel v3-volunteer-card">
          <div className="v3-bezel-core v3-volunteer-card-core">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="v3-volunteer-success"
                  initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="v3-volunteer-success-icon">
                    <IconCheck />
                  </div>
                  <h3>Thank you, {values.fullName.trim().split(' ')[0]}.</h3>
                  <p>
                    We&rsquo;ve got your details. Someone from the team will
                    reach out before the day with next steps.
                  </p>
                  <button type="button" className="v3-btn v3-btn-ghost" onClick={reset}>
                    Register Another Volunteer
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="v3-volunteer-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="v3-volunteer-field">
                    <label htmlFor="v3-vol-fullName">Full name</label>
                    <input
                      id="v3-vol-fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => update('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && (
                      <span className="v3-volunteer-error">{errors.fullName}</span>
                    )}
                  </div>

                  <div className="v3-volunteer-field">
                    <label htmlFor="v3-vol-email">Email address</label>
                    <input
                      id="v3-vol-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => update('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <span className="v3-volunteer-error">{errors.email}</span>
                    )}
                  </div>

                  <div className="v3-volunteer-field">
                    <label htmlFor="v3-vol-phone">Phone number</label>
                    <input
                      id="v3-vol-phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && (
                      <span className="v3-volunteer-error">{errors.phone}</span>
                    )}
                  </div>

                  {submitError && (
                    <span className="v3-volunteer-error v3-volunteer-submit-error">
                      {submitError}
                    </span>
                  )}

                  <MagneticButton
                    as="button"
                    type="submit"
                    className="v3-btn v3-btn-primary v3-volunteer-submit"
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting…' : 'Register to Volunteer'}
                    <span className="v3-btn-icon">
                      <IconArrowUpRight />
                    </span>
                  </MagneticButton>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

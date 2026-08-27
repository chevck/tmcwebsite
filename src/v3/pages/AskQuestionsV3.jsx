import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  IconArrowUpRight,
  IconCheck,
  IconCompass,
  IconDrop,
  IconEye,
  IconFlame,
  IconMountain,
  IconPeople,
  IconShield,
  IconX,
  LogoMark,
} from '../../components/icons.jsx'
import MagneticButton from '../../components/MagneticButton.jsx'
import AmbientField from '../components/AmbientField.jsx'
import { submitQuestion } from '../../lib/questions.js'
import '../v3.css'
import './AskQuestionsV3.css'

const THEME_STORAGE_KEY = 'v3-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
  return saved === 'light' ? 'light' : 'dark'
}

// Each pill gets its own hue, but every hue is pulled from the same warm
// night-garden family as the site's amber/emerald accents (nothing fully
// saturated or outside that palette) so the row reads as one set, not a
// grab bag of category-picker colors.
const CATEGORIES = [
  { label: 'Faith', icon: IconFlame, bg: '#f2b263', fg: '#201304' },
  { label: 'Vision', icon: IconEye, bg: '#8fd4c8', fg: '#062420' },
  { label: 'Identity / Purpose', icon: IconCompass, bg: '#e0916f', fg: '#2a1006' },
  { label: 'Relationships', icon: IconPeople, bg: '#e2a0a8', fg: '#2a0e13' },
  { label: 'Grit / Drive', icon: IconMountain, bg: '#d99a4e', fg: '#231202' },
  { label: 'Values', icon: IconShield, bg: '#55d9a3', fg: '#0b2318' },
  { label: 'Other', icon: IconDrop, bg: '#9db88c', fg: '#111f0a' },
  { label: 'Irrelevant', icon: IconX, bg: '#a9a49c', fg: '#1c1a17' },
]

const EMPTY_FORM = {
  anonymous: true,
  displayName: '',
  question: '',
  category: '',
  otherCategory: '',
}

function validate(values) {
  const errors = {}

  if (!values.anonymous && !values.displayName.trim()) {
    errors.displayName = 'Enter a name, stage name, or nickname — or switch to anonymous.'
  }

  if (!values.question.trim()) errors.question = 'Type your question first.'

  if (!values.category) errors.category = 'Pick what this question is about.'

  if (values.category === 'Other' && !values.otherCategory.trim()) {
    errors.otherCategory = 'Tell us what it applies to.'
  }

  return errors
}

export default function AskQuestionsV3() {
  const [theme] = useState(getInitialTheme)
  const { scrollYProgress } = useScroll()
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    document.title = 'Ask Questions · The Moisture Conference'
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
      await submitQuestion(values)
      setSubmitted(true)
    } catch (error) {
      console.error('Question submission failed:', error)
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
    <div className="v3-page v3-ask-page" data-theme={theme}>
      <AmbientField progress={scrollYProgress} />
      <div className="v3-ask-container">
        <Link to="/" className="v3-ask-brand">
          <LogoMark className="v3-ask-brand-icon" />
          The Moisture Conference
        </Link>

        <header className="v3-ask-head">
          <p className="v3-eyebrow">
            <span className="v3-eyebrow-dot" />
            Ask Anything
          </p>
          <h1>What&rsquo;s on your mind?</h1>
          <p>
            No question is too small, too awkward, or too heavy. Ask it
            straight, or ask it anonymously — either way, it gets read.
          </p>
        </header>

        <div className="v3-bezel v3-ask-card">
          <div className="v3-bezel-core v3-ask-card-core">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="v3-ask-success"
                  initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="v3-ask-success-icon">
                    <IconCheck />
                  </div>
                  <h3>Got it.</h3>
                  <p>
                    Your question is in. Thank you for trusting us with it.
                  </p>
                  <button type="button" className="v3-btn v3-btn-ghost" onClick={reset}>
                    Ask Another Question
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="v3-ask-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="v3-ask-field">
                    <label>How should we know you?</label>
                    <div className="v3-ask-toggle">
                      <button
                        type="button"
                        className="v3-ask-toggle-btn"
                        aria-pressed={values.anonymous}
                        onClick={() => update('anonymous', true)}
                      >
                        Stay Anonymous
                      </button>
                      <button
                        type="button"
                        className="v3-ask-toggle-btn"
                        aria-pressed={!values.anonymous}
                        onClick={() => update('anonymous', false)}
                      >
                        Share My Name
                      </button>
                    </div>
                  </div>

                  {!values.anonymous && (
                    <div className="v3-ask-field">
                      <label htmlFor="v3-ask-name">
                        Full name, stage name, or nickname
                      </label>
                      <input
                        id="v3-ask-name"
                        type="text"
                        autoComplete="name"
                        value={values.displayName}
                        onChange={(e) => update('displayName', e.target.value)}
                        aria-invalid={Boolean(errors.displayName)}
                      />
                      {errors.displayName && (
                        <span className="v3-ask-error">{errors.displayName}</span>
                      )}
                    </div>
                  )}

                  <div className="v3-ask-field">
                    <label htmlFor="v3-ask-question">Your question</label>
                    <textarea
                      id="v3-ask-question"
                      rows={4}
                      value={values.question}
                      onChange={(e) => update('question', e.target.value)}
                      aria-invalid={Boolean(errors.question)}
                    />
                    {errors.question && (
                      <span className="v3-ask-error">{errors.question}</span>
                    )}
                  </div>

                  <div className="v3-ask-field">
                    <label>This question is about&hellip;</label>
                    <div className="v3-ask-category-grid">
                      {CATEGORIES.map(({ label, icon: Icon, bg, fg }) => (
                        <button
                          key={label}
                          type="button"
                          className="v3-ask-category-pill"
                          aria-pressed={values.category === label}
                          onClick={() => update('category', label)}
                          style={{ '--v3-ask-pill-bg': bg, '--v3-ask-pill-fg': fg }}
                        >
                          <Icon />
                          {label}
                        </button>
                      ))}
                    </div>
                    {errors.category && (
                      <span className="v3-ask-error">{errors.category}</span>
                    )}
                  </div>

                  {values.category === 'Other' && (
                    <div className="v3-ask-field">
                      <label htmlFor="v3-ask-other">What does it apply to?</label>
                      <input
                        id="v3-ask-other"
                        type="text"
                        value={values.otherCategory}
                        onChange={(e) => update('otherCategory', e.target.value)}
                        aria-invalid={Boolean(errors.otherCategory)}
                      />
                      {errors.otherCategory && (
                        <span className="v3-ask-error">{errors.otherCategory}</span>
                      )}
                    </div>
                  )}

                  {submitError && (
                    <span className="v3-ask-error v3-ask-submit-error">
                      {submitError}
                    </span>
                  )}

                  <MagneticButton
                    as="button"
                    type="submit"
                    className="v3-btn v3-btn-primary v3-ask-submit"
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting…' : 'Send My Question'}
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

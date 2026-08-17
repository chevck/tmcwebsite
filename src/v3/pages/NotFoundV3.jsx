import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconArrowUpRight, LogoMark } from '../../components/icons.jsx'
import '../v3.css'
import './NotFoundV3.css'

const THEME_STORAGE_KEY = 'v3-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
  return saved === 'light' ? 'light' : 'dark'
}

export default function NotFoundV3() {
  const [theme] = useState(getInitialTheme)

  useEffect(() => {
    document.title = 'Page not found · The Moisture Conference'
  }, [])

  return (
    <div className="v3-page v3-notfound-page" data-theme={theme}>
      <div className="v3-notfound-container">
        <Link to="/" className="v3-notfound-brand">
          <LogoMark className="v3-notfound-brand-icon" />
          The Moisture Conference
        </Link>

        <p className="v3-eyebrow">
          <span className="v3-eyebrow-dot" />
          404
        </p>
        <h1>This ground&rsquo;s still dry.</h1>
        <p className="v3-notfound-copy">
          There&rsquo;s nothing here. The page you&rsquo;re looking for
          doesn&rsquo;t exist, or it moved.
        </p>

        <Link to="/" className="v3-btn v3-btn-primary">
          Back to the site
          <span className="v3-btn-icon">
            <IconArrowUpRight />
          </span>
        </Link>
      </div>
    </div>
  )
}

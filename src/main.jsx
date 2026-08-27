import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AppV2 from './v2/AppV2.jsx'
import AppV3 from './v3/AppV3.jsx'
import AppV4 from './v4/AppV4.jsx'
import RSVPListV3 from './v3/pages/RSVPListV3.jsx'
import VolunteerV3 from './v3/pages/VolunteerV3.jsx'
import AskQuestionsV3 from './v3/pages/AskQuestionsV3.jsx'
import QuestionsHiddenV3 from './v3/pages/QuestionsHiddenV3.jsx'
import NotFoundV3 from './v3/pages/NotFoundV3.jsx'
import ContactWidget from './components/ContactWidget.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Night Garden is the main landing page now; Classic moved to /v3. */}
        <Route path="/" element={<AppV3 />} />
        <Route path="/v2" element={<AppV2 />} />
        <Route path="/v3" element={<App />} />
        <Route path="/v4" element={<AppV4 />} />
        {/* Unlisted on purpose — not linked from any nav/footer. Direct-URL only. */}
        <Route path="/rsvp-men" element={<RSVPListV3 />} />
        {/* Public: shareable link for volunteer sign-ups. */}
        <Route path="/volunteer" element={<VolunteerV3 />} />
        {/* Public: shareable link for submitting questions. */}
        <Route path="/ask-questions" element={<AskQuestionsV3 />} />
        {/* Unlisted on purpose — not linked from any nav/footer. Direct-URL only. */}
        <Route path="/questions-hh" element={<QuestionsHiddenV3 />} />
        {/* Catch-all: must stay last so it only matches unknown routes. */}
        <Route path="*" element={<NotFoundV3 />} />
      </Routes>
      <ContactWidget />
    </BrowserRouter>
  </StrictMode>,
)

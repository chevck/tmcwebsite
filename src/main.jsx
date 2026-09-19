import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppV3 from './v3/AppV3.jsx'
import MediaV3 from './v3/MediaV3.jsx'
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
        <Route path="/" element={<AppV3 />} />
        <Route path="/media" element={<MediaV3 />} />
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

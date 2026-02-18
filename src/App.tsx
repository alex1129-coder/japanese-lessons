import { HashRouter, Routes, Route } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppLayout } from '@/components/layout/AppLayout'
import { HomePage } from '@/pages/HomePage'
import { LessonPage } from '@/pages/LessonPage'

export default function App() {
  return (
    <HashRouter>
      <TooltipProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/lesson/:slug" element={<LessonPage />} />
          </Route>
        </Routes>
      </TooltipProvider>
    </HashRouter>
  )
}

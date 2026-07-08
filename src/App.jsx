import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ThemeToggle from './components/ThemeToggle'
import Landing from './pages/Landing'
import About from './pages/About'
import Projects from './pages/Projects'
import Internships from './pages/Internships'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/internships" element={<Internships />} />
      </Routes>
    </BrowserRouter>
  )
}

import { useState } from 'react'
import Profile from '../components/Profile.jsx'
import Leaderboards from '../components/Leaderboards.jsx'
import Tournaments from '../components/Tournaments.jsx'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          <Route path="/profile" element={<Profile />} />
          <Route path="/leaderboards" element={<Leaderboards />} /> 
            <Route path="/tournaments" element={<Tournaments />} /> 
        </Routes>
      </Router>
    </>
  )
}

export default App

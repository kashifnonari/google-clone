import React from 'react'
import { Routes as Router, Route } from 'react-router'
import Home from './pages/Home'
import Results from './pages/Results'
const App = () => {
  return (
    <Router>
      <Route path='/' element={<Home />} />
      <Route path="/search" element={<Results />} />
    </Router>
  )
}

export default App
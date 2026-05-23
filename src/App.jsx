import React from 'react'
import Home from './components/assets/Home/Home'
import NewYork from './components/assets/NewYork/NewYork'
import Contact from './components/assets/Contact/Contact'
import SF from './components/assets/SF/SF'
import ATL from './components/assets/ATL/ATL'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';


function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/new-york' element={<NewYork/>} />
        <Route path = '/san-francisco' element={<SF/>} />
        <Route path = '/atlanta' element={<ATL/>} />
        <Route path='/contact' element={<Contact/>} />
      </Routes>
    </Router>
  )
}

export default App
import React, { useState } from 'react'
import './Home.css';
import { useNavigate } from 'react-router-dom'

function Home() {
  const [isDropdown, setIsDropdown] = useState(false)
  const navigate = useNavigate()
  

  return (
    <div className='home'>
      <div className='navbar'>
        <div className='navdiv'>

          <ul className='nav-links'>
            <li>Home</li>
            <li>About</li>
            <li onClick={() => navigate('/contact')}>Contact</li>

            <li
              className='dropdown-container'
              onMouseEnter={() => setIsDropdown(true)}
              onMouseLeave={() => setIsDropdown(false)}
            >
              <span>Trips ▾</span>

              {isDropdown && (
                <ul className='dropdown-menu'>
                  <li onClick={() => navigate('/new-york')}>New York</li>
                  <li onClick={() => navigate('/san-francisco')}>San Francisco</li>
                  <li onClick={() => navigate('/atl')}>Atlanta</li>
                  <li>Arizona / NM</li>
                  <li>Florida</li>
                  <li>Chicago</li>
                  <li>CO / UT</li>
                  <li>Seattle</li>
                </ul>
              )}
            </li>

            <li>Events</li>
          </ul>

          <p>Hello, User!</p>

        </div>
      </div>

      <div className='jumbotron'>
        <h1>Welcome</h1>
      </div>
    </div>
  )
}

export default Home
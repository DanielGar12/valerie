import React from 'react';
import { useState } from 'react';
import './NewYork.css';
import { useNavigate } from 'react-router-dom'
import NYC1 from '../../../Assets/NYCBACk.jpg'
import NYC2 from '../../../Assets/NYC2.jpg'
import NYC3 from '../../../Assets/NYC3.jpg'
import NYC4 from '../../../Assets/NYC4.jpg'
import NYC5 from '../../../Assets/NYC5.jpg'

function NewYork() {
  const navigate = useNavigate();
    const [isDropdown, setIsDropdown] = useState(false)
      const [isGallery, setIsGallery] = useState(false)
      const [isOpen, setIsOpen] = useState(false)
      const [currentPhoto, setCurrentPhoto] = useState(null)
    

  return (
    <div className='newyork'>
    <div className='navbar'>
        <div className='navdiv'>

          <ul className='nav-links'>
            <li onClick={() => navigate('/')}>Home</li>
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
                  <li>New York</li>
                  <li>San Francisco</li>
                  <li>Atlanta</li>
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
        <div className='jumbotronNY'>
            <h1>New York</h1>
        </div>
                    <div className='bodyNy'>

              <div className='mininav'>
        <div className='mininavbar'>
            <ul>
                <div className='listText' onClick={() => setIsGallery(false)}>

                    <li>Text</li>
                    {!isGallery &&
                    <div className='line'></div>
                }
                </div>
                <div className='listText' onClick={() => setIsGallery(true)}>
                
                    <li>Gallery</li>
                    
                    {isGallery? <div className='line'></div>
                    : null
                    
                    
                }
                     

                </div>
            </ul>

        </div>
      </div>
                {!isGallery? <div className='text'>
                    <p>Text</p>
                    </div> : <div className='gallery'>
                    <img onClick={() => { setCurrentPhoto(NYC1); setIsOpen(true); }} src={NYC1} alt='NYC1' className='galleryImg'/>
                    {isOpen ? (
                      <div className='pictureModal' onClick={() => setIsOpen(false)}>
                        <img src={currentPhoto || NYC1} alt='modal' className='modalImg' onClick={(e) => e.stopPropagation()} />
                      </div>
                    ) : null}
                    <img onClick={() => { setCurrentPhoto(NYC2); setIsOpen(true); }} src={NYC2} alt='NYC2' className='galleryImg'/>
                    <img onClick={() => { setCurrentPhoto(NYC3); setIsOpen(true); }} src={NYC3} alt='NYC3' className='galleryImg'/>
                    <img onClick={() => { setCurrentPhoto(NYC4); setIsOpen(true); }} src={NYC4} alt='NYC4' className='galleryImg'/>
                    <img onClick={() => { setCurrentPhoto(NYC5); setIsOpen(true); }} src={NYC5} alt='NYC5' className='galleryImg'/>
                    </div>}

                </div>
      </div>
  )
}

export default NewYork
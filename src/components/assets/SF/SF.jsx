import React from 'react';
import { useState } from 'react';
import './SF.css';
import { useNavigate } from 'react-router-dom'
import SF1 from '../../../Assets/SF1.jpg'
import SF2 from '../../../Assets/SF2.jpg'
import SF3 from '../../../Assets/SF3.jpg'
import SF4 from '../../../Assets/SF4.jpg'
import SF5 from '../../../Assets/SF5.jpg'

function SF() {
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
        <div className='jumbotronSF'>
            <h1>San Francisco</h1>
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
                    <img onClick={() => { setCurrentPhoto(SF1); setIsOpen(true); }} src={SF1} alt='SF1' className='galleryImg'/>
                    {isOpen ? (
                      <div className='pictureModal' onClick={() => setIsOpen(false)}>
                        <img src={currentPhoto || SF1} alt='modal' className='modalImg' onClick={(e) => e.stopPropagation()} />
                      </div>
                    ) : null}
                    <img onClick={() => { setCurrentPhoto(SF2); setIsOpen(true); }} src={SF2} alt='SF2' className='galleryImg'/>
                    <img onClick={() => { setCurrentPhoto(SF3); setIsOpen(true); }} src={SF3} alt='SF3' className='galleryImg'/>
                    <img onClick={() => { setCurrentPhoto(SF4); setIsOpen(true); }} src={SF4} alt='SF4' className='galleryImg'/>
                    <img onClick={() => { setCurrentPhoto(SF5); setIsOpen(true); }} src={SF5} alt='SF5' className='galleryImg'/>
                    </div>}

                </div>
      </div>
  )
}

export default SF
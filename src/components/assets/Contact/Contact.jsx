import React, { useState } from 'react'
import './Contact.css';
import { useNavigate } from 'react-router-dom'


function Contact() {
  const [isDropdown, setIsDropdown] = useState(false);
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [buttonClicked, setButtonClicked] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);


  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.length == 0 || email.length == 0 || message.length == 0) {
      setButtonClicked(true);
      setIsSubmitted(false);
      return;
    }

    else{


    setIsSubmitted(true);
    }
  }

  return (
    <div className='contact'>
      <div className='navbar'>
        <div className='navdiv'>

          <ul className='nav-links'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>

            <li
              className='dropdown-container'
              onMouseEnter={() => setIsDropdown(true)}
              onMouseLeave={() => setIsDropdown(false)}
            >
              <span>Trips ▾</span>

              {isDropdown && (
                <ul className='dropdown-menu'>
                  <li onClick={() => navigate('/new-york')}>New York</li>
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
        <div className='jumbotronAbout'>
              {!isSubmitted? 
              <div className='contactForm'>
                <h1>Contact Us</h1>
                <form>
                  {name.length == 0 && buttonClicked ?  <p className='errorMessage'>Please enter your name.</p> : null}
                  
                  <input 
                  className={name.length == 0 && buttonClicked ? 'error' : ''}
                  type="text" placeholder="Your Name" onChange={(e) => setName(e.target.value)} />
                  
                  {email.length == 0 && buttonClicked ?  <p className='errorMessage'>Please enter your email.</p> : null}
                  <input 
                  className={email.length == 0 && buttonClicked ? 'error' : ''}
                  type="email" placeholder="Your Email" onChange={(e) => setEmail(e.target.value)} />
                  {message.length == 0 && buttonClicked ?  <p className='errorMessage'>Please enter a message.</p> : null}
                  <textarea 
                  className={message.length == 0 && buttonClicked ? 'error' : ''}
                  placeholder="Your Message" onChange={(e) => setMessage(e.target.value)}></textarea>
                  <div className='sendButton' onClick={handleSubmit}>
                    Send Message
                  </div>
                </form>
              </div>
              : <div className='thankYouMessage'>
                  <h1>Thank you for reaching out!</h1>
                  <p>We will get back to you as soon as possible.</p>
                  <div className="sendButton" onClick={() => navigate('/')}>
                    Return Home
                  </div>
              </div>}
        </div>
      </div>
  )
}

export default Contact;
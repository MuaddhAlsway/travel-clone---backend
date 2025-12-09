import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contactus = () => {
  const form = useRef();
  const [status, setStatus] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_05j2cvx',    // Your EmailJS Service ID
        'template_6l5yp3g',   // Your EmailJS Template ID
        form.current,
        'uh2IfQk2ckHyymhBA'   // Your EmailJS Public Key
      )
      .then(
        () => {
          setStatus('Message sent successfully!');
          setShowPopup(true);
          form.current.reset();

          setTimeout(() => {
            setShowPopup(false);
            setStatus('');
          }, 3000); // popup disappears after 3 seconds
        },
        (error) => {
          console.error('FAILED...', error.text);
          setStatus('Failed to send message. Please try again.');
          setShowPopup(true);

          setTimeout(() => {
            setShowPopup(false);
            setStatus('');
          }, 3000);
        }
      );
  };

  return (
    <div className="contactContainer">
      <form ref={form} onSubmit={sendEmail} className="contactForm">
        <h2>Contact Us</h2>

        <label>Name</label>
        <input type="text" name="user_name" placeholder="Your Name" required />

        <label>Email</label>
        <input type="email" name="user_email" placeholder="Your Email" required />

        <label>Subject</label>
        <input type="text" name="title" placeholder="Subject" required />

        <label>Message</label>
        <textarea name="message" placeholder="Your Message" rows="5" required />

        <button type="submit">Send Message</button>
      </form>

      {/* Popup */}
      {showPopup && <div className={`popup ${status.includes('Failed') ? 'error' : 'success'}`}>{status}</div>}
    </div>
  );
};

export default Contactus;

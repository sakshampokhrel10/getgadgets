import React from "react";

function Contact() {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We’re here to help! Reach out to us anytime.</p>
      </div>

      <div className="contact-content">
        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message sent successfully!");
              e.target.reset();
            }}
          >
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <input type="text" name="subject" placeholder="Subject" required />
            <textarea name="message" placeholder="Your Message" rows="6" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="contact-info">
          <h2>Contact Info</h2>
          <p><strong>Address:</strong> Jadibutti, Narephant</p>
          <p><strong>Phone:</strong> 9876543321</p>
          <p><strong>Email:</strong> support@getgadgets.com</p>

          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          </div>

          {/* Google Map */}
          <div className="map">
            <iframe
              title="GetGadgets Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1159.970445986699!2d85.34966427543554!3d27.67028513994661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19e53cca7fbd%3A0x7a9da95612f3de8d!2sHumagain%20kirana%20store!5e0!3m2!1sen!2snp!4v1764957013169!5m2!1sen!2snp" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

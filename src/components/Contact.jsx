// components/Contact.js
function Contact() {
  return (
    <section className="contact">
      <h2>Contact Us</h2>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p>Chennai, Tamil Nadu</p>
          <p> +91 9876543210</p>
          <p>✉ foodexpress@gmail.com</p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Enter Your Name" />
          <input type="email" placeholder="Enter Your Email" />
          <textarea placeholder="Enter Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
export default Contact;

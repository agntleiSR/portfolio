import { useRef } from "react";
import emailjs from "@emailjs/browser";
import "../css/contact.css";

function Contact() {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_2b9lj2a",
      "template_qrf1utt",
      form.current,
      "0ApDb17oU_s37W8GA"
    )
    .then(() => {
      alert("Message sent successfully!");
      form.current.reset();
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send message.");
    });
  };

  return (
    <section className="contact" id="contact">

      <span>GET IN TOUCH</span>

      <h2>Let's Work Together</h2>

      <p>
        I'm open to software development opportunities,
        internships, and freelance projects.
      </p>

      <form ref={form} onSubmit={sendEmail}>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
        />

        <textarea
          name="message"
          rows="6"
          placeholder="Your Message"
          required
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;
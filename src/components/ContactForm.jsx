import { useRef } from 'react';
import emailjs from 'emailjs-com';

const ContactForm = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_yaykk0b', // Replace with your Service ID
        'template_9lxcu5s', // Replace with your Template ID
        form.current,
        'cmdSurNkoT3eiuyp4'      // Replace with your User ID
      )
      .then(
        (result) => {
          console.log('Email sent successfully:', result.text);
          alert('Message Sent!');
        },
        (error) => {
          console.error('Error sending email:', error.text);
          alert('Failed to send message. Try again later.');
        }
      );
  };

  return (
    <form ref={form} onSubmit={sendEmail}>
      <label>Name</label>
      <input type="text" name="user_name" required />

      <label>Email</label>
      <input type="email" name="user_email" required />

      <label>Message</label>
      <textarea name="message" required />

      <button type="submit">Send</button>
    </form>
  );
};

export default ContactForm;

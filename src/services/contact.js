import emailjs from '@emailjs/browser';

const config = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID,
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
};

// Param names match the existing EmailJS template (from_name, from_email, subject, message).
export async function sendContactMessage({ name, email, subject = '', message }) {
  if (!config.serviceId || !config.templateId || !config.publicKey) {
    throw new Error('Contact form is not configured: missing REACT_APP_EMAILJS_* environment variables.');
  }

  try {
    await emailjs.send(
      config.serviceId,
      config.templateId,
      { from_name: name, from_email: email, subject, message },
      { publicKey: config.publicKey }
    );
  } catch (error) {
    throw new Error(`Message could not be sent (${error?.text ?? 'unknown error'}).`);
  }
}

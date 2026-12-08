import Page from '../components/Page';
import ContactLink from '../components/ContactLink';
import ContactForm from '../components/ContactForm';
import { contact } from '../content';

export default function Contact({ meta, heading, next }) {
  return (
    <Page meta={meta} heading={heading} next={next}>
      <ul className="max-w-2xl">
        {contact.channels.map((channel) => (
          <ContactLink key={channel.label} {...channel} />
        ))}
      </ul>
      <p className="mt-6 text-muted">{contact.location}</p>

      <h2 className="mt-16 font-display text-2xl tracking-tight md:text-3xl">{contact.form.heading}</h2>
      <div className="mt-6">
        <ContactForm copy={contact.form} />
      </div>
    </Page>
  );
}

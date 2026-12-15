import Button from '../components/Button';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import { contact } from '../content';

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" data-tone="dark" className="hero-glow py-24 text-white md:py-36">
      <div className="mx-auto max-w-6xl px-6 text-center md:px-10">
        <Reveal as="h2" id="contact-heading" className="font-display text-5xl font-medium tracking-tightest md:text-7xl">
          {contact.heading}
        </Reveal>
        <Reveal delay={100}>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">{contact.location}</p>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {contact.channels.map((channel, index) => (
              <li key={channel.label}>
                {channel.href ? (
                  <Button
                    href={channel.href}
                    variant={index === 0 ? 'inverse' : 'glass'}
                    arrow={index === 0}
                    {...(channel.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    {channel.label}
                  </Button>
                ) : (
                  <span className="inline-flex rounded-full px-6 py-3 text-[15px] text-white/60 ring-1 ring-inset ring-white/20">
                    {channel.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200} className="mx-auto mt-20 max-w-2xl rounded-[2rem] bg-paper p-6 text-left text-ink shadow-card md:p-10">
          <h3 className="font-display text-2xl font-medium tracking-tight">{contact.form.heading}</h3>
          <div className="mt-6">
            <ContactForm copy={contact.form} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

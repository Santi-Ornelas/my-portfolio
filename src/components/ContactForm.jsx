import { useState } from 'react';
import Button from './Button';
import { sendContactMessage } from '../services/contact';

const fieldClass =
  'mt-2 w-full rounded-2xl bg-surface px-4 py-3 text-ink ring-1 ring-inset ring-line transition-shadow focus:outline-none focus:ring-2 focus:ring-ink';

export default function ContactForm({ copy }) {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      await sendContactMessage(Object.fromEntries(new FormData(form)));
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  }

  const statusMessage = { sent: copy.success, error: copy.error }[status];

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      {copy.fields.map(({ name, label, type, autoComplete, required, multiline }) => {
        const id = `contact-${name}`;
        return (
          <div key={name} className={multiline || name === 'subject' ? 'sm:col-span-2' : ''}>
            <label htmlFor={id} className="text-sm font-medium">
              {label}
            </label>
            {multiline ? (
              <textarea id={id} name={name} rows={5} required={required} className={`${fieldClass} resize-y`} />
            ) : (
              <input id={id} name={name} type={type} autoComplete={autoComplete} required={required} className={fieldClass} />
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" variant="dark" arrow disabled={status === 'sending'}>
          {status === 'sending' ? copy.sending : copy.submit}
        </Button>
        <p role="status" className="text-sm text-muted">
          {statusMessage}
        </p>
      </div>
    </form>
  );
}

import { useState, type FormEvent } from 'react';
import { PageHero } from '../components/Sections';
import { Icon } from '../components/Icons';
import { brand, contact } from '../data/site';

// ─────────────────────────────────────────────────────────────────────────────
// WEB3FORMS ACCESS KEY: paste your key here (get one free at https://web3forms.com).
// Submissions from the Contact and Send a Resume forms are emailed to the address
// the key was created for. This key is meant to be public; it is safe in the site's code.
// ─────────────────────────────────────────────────────────────────────────────
const WEB3FORMS_ACCESS_KEY: string = 'YOUR_WEB3FORMS_ACCESS_KEY';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const isConfigured = WEB3FORMS_ACCESS_KEY !== 'YOUR_WEB3FORMS_ACCESS_KEY' && WEB3FORMS_ACCESS_KEY.trim() !== '';

interface FormState {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

const emptyForm = (topic = 'Shipping Quote'): FormState => ({ name: '', email: '', phone: '', topic, message: '' });

export default function Contact({ title = 'Contact Us', intro, topic }: { title?: string; intro?: string; topic?: string }) {
  const [form, setForm] = useState<FormState>(() => emptyForm(topic));
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const sending = status === 'sending';

  const update = (k: keyof FormState) => (e: { target: { value: string } }) => {
    setForm({ ...form, [k]: e.target.value });
    if (status === 'success') setStatus('idle'); // starting a new message clears the old confirmation
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;

    if (!isConfigured) {
      setStatus('error');
      setError(`Our online form isn't set up yet. Please call ${contact.person} at ${contact.phoneDisplay}.`);
      return;
    }

    setStatus('sending');
    setError('');
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `${form.topic}: new message from ${form.name} (${title})`,
          from_name: `${brand.name} website`,
          name: form.name,
          email: form.email, // Web3Forms uses this as the reply-to address
          phone: form.phone || 'Not provided',
          topic: form.topic,
          message: form.message,
          page: title,
          botcheck, // hidden spam trap: real visitors never tick it
        }),
      });
      const data: { success?: boolean; message?: string } = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `Request failed (${res.status})`);

      setStatus('success');
      setForm(emptyForm(topic));
    } catch (err) {
      setStatus('error');
      setError(
        `Sorry, your message could not be sent${err instanceof Error && err.message ? ` (${err.message})` : ''}. ` +
          `Please try again, or call ${contact.person} at ${contact.phoneDisplay}.`,
      );
    }
  };

  return (
    <>
      <PageHero title={title} subtitle={intro ?? 'Need a cross-border quote? Call or send us a message.'} />
      <section className="section">
        <div className="container contact">
          <div className="contact__info">
            <h2>Get In Touch</h2>
            <ul>
              <li>
                <Icon name="phone" size={22} />
                <div>
                  <strong>{contact.person}</strong>
                  <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <Icon name="pin" size={22} />
                <div>
                  <strong>Office</strong>
                  <address className="contact__address">
                    {contact.address.streetLine}
                    <br />
                    {contact.address.cityLine}
                    <br />
                    {contact.address.province}, {contact.address.country}
                  </address>
                  <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Get directions <Icon name="arrow" size={16} />
                  </a>
                </div>
              </li>
              <li>
                <Icon name="check" size={22} />
                <div>
                  <strong>Service Area</strong>
                  <span>Cross-border only: Canada to USA and back</span>
                </div>
              </li>
            </ul>
            <iframe
              title={`Map of the ${contact.address.city} office`}
              className="contact__map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={contact.mapEmbedUrl}
            />
          </div>
          <form className="form" onSubmit={onSubmit} aria-busy={sending}>
            <div aria-live="polite">
              {status === 'success' && <div className="form__success">Thanks! Your message has been sent. We'll be in touch shortly.</div>}
              {status === 'error' && (
                <div className="form__error" role="alert">
                  {error}
                </div>
              )}
            </div>
            {/* Spam trap: hidden from people, but bots fill it in and Web3Forms then rejects the message */}
            <input
              type="checkbox"
              name="botcheck"
              className="form__botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
            />
            <div className="form__row">
              <label>
                Full Name*
                <input required value={form.name} onChange={update('name')} />
              </label>
              <label>
                Email*
                <input required type="email" value={form.email} onChange={update('email')} />
              </label>
            </div>
            <div className="form__row">
              <label>
                Phone
                <input type="tel" value={form.phone} onChange={update('phone')} />
              </label>
              <label>
                I'm interested in
                <select value={form.topic} onChange={update('topic')}>
                  <option>Shipping Quote</option>
                  <option>Driving Opportunities</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            <label>
              Message*
              <textarea required rows={6} value={form.message} onChange={update('message')} />
            </label>
            <button type="submit" className="btn btn--primary btn--lg" disabled={sending}>
              {sending ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

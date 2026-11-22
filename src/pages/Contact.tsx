import { Flags, PageHero } from '../components/Sections';
import { Icon } from '../components/Icons';
import { brand, contact } from '../data/site';

// Contact details only (no form). Phone-first layout: most customers call, so the number is the
// centrepiece, with Call / Email buttons, then the office address bar and a full-width map.
// Also used for the "Send a Resume" page, with its own heading, text, email subject and note.
export default function Contact({
  title = 'Contact Us',
  intro = 'Need a cross-border quote? Call or email us and you’ll deal directly with the owner.',
  heading = 'Talk to the owner directly',
  text = `No call centre, no ticket numbers. Call ${contact.person} for quotes, lanes and anything about your freight.`,
  emailSubject = `Quote request – ${brand.name}`,
  note,
}: {
  title?: string;
  intro?: string;
  heading?: string;
  text?: string;
  emailSubject?: string;
  note?: string;
}) {
  return (
    <>
      <PageHero title={title} subtitle={intro} />
      <section className="section">
        <div className="container container--narrow contact-hero">
          <span className="eyebrow">Get in touch</span>
          <h2>{heading}</h2>
          <p className="contact-hero__text">{text}</p>

          <p className="contact-hero__label">
            <Icon name="phone" size={16} /> Call {contact.person}
          </p>
          <a href={contact.phoneHref} className="contact-hero__phone">
            {contact.phoneDisplay}
          </a>

          <div className="contact-hero__actions">
            <a href={contact.phoneHref} className="btn btn--primary btn--lg">
              <Icon name="phone" size={18} /> Call Now
            </a>
            {contact.email && (
              <a href={contact.emailHref(emailSubject)} className="btn btn--ghost btn--lg">
                <Icon name="mail" size={18} /> Email Us
              </a>
            )}
          </div>
          {contact.email && (
            <a href={contact.emailHref(emailSubject)} className="contact-hero__email">
              {contact.email}
            </a>
          )}

          {note && <p className="contact-hero__note">{note}</p>}
        </div>

        <div className="container contact-map">
          <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="contact-address">
            <span className="contact-address__icon">
              <Icon name="pin" size={22} />
            </span>
            <span className="contact-address__text">
              <strong>Office</strong>
              <span>
                {contact.address.streetLine}, {contact.address.cityLine}, {contact.address.country}
              </span>
            </span>
            <span className="contact-address__go">
              Get directions <Icon name="arrow" size={16} />
            </span>
          </a>

          <div className="contact-map__frame">
            <iframe
              title={`Map of the ${contact.address.city} office`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={contact.mapEmbedUrl}
            />
          </div>

          <p className="contact-map__area">
            <Flags size={16} /> Cross-border only · Canada to USA and back
          </p>
        </div>
      </section>
    </>
  );
}

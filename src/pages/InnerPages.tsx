// Inner pages built from shared sections.
import { Link } from '../router';
import { brand, contact, images, services } from '../data/site';
import { Careers, ContactCta, Faq, Flags, PageHero, Process, SectionHead, ServicesGrid, Stats } from '../components/Sections';
import { Icon } from '../components/Icons';

export function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" subtitle="Freight, machinery, lumber, steel, wide and specialized shipments between Canada and the USA." />
      <ServicesGrid />
      <Process />
      <ContactCta />
    </>
  );
}

// "Our Commitment" points on the About page.
const commitments = [
  { title: 'Reliable Transportation', text: 'Dedicated to safe and dependable freight movement.' },
  { title: 'On-Time Performance', text: 'Focused on meeting pickup and delivery commitments.' },
  { title: 'Professional Service', text: 'Building strong relationships through communication and accountability.' },
  { title: 'Cross-Border Expertise', text: 'Connecting Canadian and US markets with dependable transportation solutions.' },
  { title: 'Customer Satisfaction', text: 'Every shipment receives the attention and care it deserves.' },
];

export function AboutPage() {
  return (
    <>
      <PageHero title="About Us" subtitle={`Cross-border trucking from ${contact.address.city}, ${contact.address.province} since ${brand.founded}.`} image={images.about} />

      <section className="section">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Who We Are" title="Moving Freight. Building Trust. Delivering Excellence." />
            <p className="lead">
              At <strong>{brand.shortName}</strong>, we believe logistics is more than moving freight from one destination to another. It’s about
              building lasting relationships, delivering dependable service, and keeping businesses moving forward.
            </p>
            <p className="lead">
              Established in {brand.founded}, {brand.shortName} has grown into a trusted transportation partner, providing reliable freight
              solutions across Canada and the United States. With a fleet of {brand.trucks} trucks and expertise across {services.length} freight
              specialties, we are committed to delivering safe, efficient, and dependable transportation services.
            </p>
            <a href={contact.phoneHref} className="btn btn--primary">
              Call {contact.phoneDisplay}
            </a>
          </div>
          <div className="split__media">
            <img src={images.about} alt="Flatbed semi truck hauling a specialized load" />
          </div>
        </div>
      </section>

      <Stats />

      <section className="section section--dark">
        <div className="container">
          <div className="center mb">
            <Flags size={40} />
          </div>
          <SectionHead
            light
            center
            eyebrow="Cross-Border Network"
            title="Connecting Canada and the USA"
            text="Our cross-border transportation network connects businesses across Canada and the United States. We understand the importance of on-time deliveries, clear communication, and professional handling of every shipment."
          />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead center eyebrow="What We Stand For" title="Our Commitment" />
          {/* A road down the middle with each commitment as a numbered stop, alternating sides */}
          <ol className="commit-road">
            {commitments.map((c, i) => (
              <li key={c.title} className="commit-stop">
                <span className="commit-stop__num">{String(i + 1).padStart(2, '0')}</span>
                <div className="commit-stop__body">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow vision">
          <span className="eyebrow">Our Vision</span>
          <p className="vision__text">
            To become a leading transportation partner in North America by continuously improving our services, strengthening customer
            relationships, and delivering logistics solutions businesses can count on.
          </p>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <p className="cta-band__kicker">{brand.shortName}</p>
            <h2>Your Freight. Our Commitment. Every Mile Matters.</h2>
          </div>
          <a href={contact.phoneHref} className="btn btn--dark btn--lg">
            Call {contact.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}

export function DrivePage() {
  return (
    <>
      <PageHero title="Drive With Us" subtitle="Cross-border driving opportunities between Canada and the USA." image={images.driver} />
      <Careers />
      <section className="section section--alt">
        <div className="container container--narrow">
          <SectionHead title="What We Look For" />
          <ul className="checklist">
            {['Valid Class 1 / CDL-A licence', 'Cross-border experience', 'Eligible to cross the Canada–USA border', 'Clean driving record', 'Flatbed / securement experience is an asset'].map(
              (x) => (
                <li key={x}>
                  <Icon name="check" /> {x}
                </li>
              ),
            )}
          </ul>
          <div className="hero__actions">
            <a href={contact.phoneHref} className="btn btn--primary">
              Call {contact.person}: {contact.phoneDisplay}
            </a>
            <Link to="/send-a-resume" className="btn btn--dark">
              Send a Resume
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqPage() {
  return (
    <>
      <PageHero title="FAQ" subtitle="Answers to the questions we hear most." />
      <Faq />
      <ContactCta />
    </>
  );
}

export function NotFound() {
  return (
    <section className="section">
      <div className="container center">
        <h1>404</h1>
        <p className="lead">Sorry, that page could not be found.</p>
        <Link to="/" className="btn btn--primary">
          Back Home
        </Link>
      </div>
    </section>
  );
}

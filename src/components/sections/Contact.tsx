import { CONTACT, CONTACT_ITEMS, SOCIALS } from '@/data/content';

export default function Contact() {
  return (
    <div id="contact">
      <div className="bg-color-sky-light">
        <div className="container content-lg">
          <div className="row">
            <div className="col-md-5 md-margin-b-60">
              <div className="eyebrow">{CONTACT.eyebrow}</div>
              <h2 className="contact-title">{CONTACT.title}</h2>
              <p className="contact-text">{CONTACT.text}</p>
              <a href={CONTACT.ctaHref} className="btn-theme btn-theme-md btn-base-bg text-uppercase">{CONTACT.cta}</a>
              <ul className="list-inline contact-socials">
                {SOCIALS.map((s) => (
                  <li key={s.icon}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="social-icons"><i className={s.icon} /></a>
                  </li>
                ))}
              </ul>
            </div>

            {/* <div className="col-md-7">
              <div className="contact-grid">
                {CONTACT_ITEMS.map(({ label, value, icon, href }) => (
                  <div key={label} className="contact-card">
                    <i className={`contact-icon ${icon}`} />
                    <div className="contact-body">
                      <div className="contact-label">{label}</div>
                      {href
                        ? <a className="contact-value" href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{value}</a>
                        : <div className="contact-value">{value}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

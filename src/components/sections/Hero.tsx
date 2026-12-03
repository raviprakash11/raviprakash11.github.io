import { SITE, SOCIALS } from '@/data/content';

export default function Hero() {
  return (
    <div className="promo-block">
      <div className="container">
        <div className="row">
          <div className="col-sm-6 sm-margin-b-60">
            <div className="margin-b-30">
              <h1 className="promo-block-title">Ravi <br />Prakash</h1>
              <p className="promo-block-text">{SITE.tagline}</p>
            </div>
            <ul className="list-inline">
              {SOCIALS.map((s) => (
                <li key={s.icon}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="social-icons"><i className={s.icon} /></a>
                </li>
              ))}
            </ul>
          </div>
          {/* <div className="col-sm-6">
            <div className="promo-block-img-wrap">
              <img className="promo-block-img img-responsive" src={SITE.heroImage} alt="Avatar" />
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}

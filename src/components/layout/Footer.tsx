import { SITE } from '@/data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="content container">
        <div className="row">
          <div className="col-xs-6">
            <img className="footer-logo" src={SITE.logo} alt="RP Logo" />
          </div>
          <div className="col-xs-6 text-right sm-text-left">
            {/* the original markup had <p><div>…</div></p>, which browsers render as two empty <p>s around the div */}
            <p className="margin-b-0" />
            <div className="fweight-400">{SITE.copyright}</div>
            <p />
          </div>
        </div>
      </div>
    </footer>
  );
}

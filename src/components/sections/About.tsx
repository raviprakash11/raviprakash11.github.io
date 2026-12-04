import ProgressBox from '@/components/ui/ProgressBox';
import { ABOUT, SITE, SKILLS } from '@/data/content';
import { rich } from '@/lib/rich';

const CV_URL: string = SITE.cv;

export default function About() {
  return (
    <div id="about" className="about">
      <div className="container content-lg">
        <div className="row">
          <div className="col-md-5 md-margin-b-60">
            <div className="about-photo">
              <img className="full-width img-responsive" src={SITE.aboutImage} alt="Ravi Prakash" />
            </div>
          </div>

          <div className="col-md-7">
            <div className="eyebrow">{ABOUT.eyebrow}</div>
            <h2 className="about-title">{ABOUT.title}</h2>
            {ABOUT.paragraphs.map((p, i) => <p key={i} className="about-text">{rich(p)}</p>)}

            <div className="about-stats">
              {ABOUT.stats.map((s) => (
                <div key={s.label} className="about-stat">
                  <div className="about-stat-value">{s.value}</div>
                  <div className="about-stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="about-skills">
              {SKILLS.map((s) => <ProgressBox key={s.label} {...s} />)}
            </div>

            <div className="about-beyond">
              <h4>{ABOUT.beyondTitle}</h4>
              <p>{ABOUT.beyond}</p>
              <div className="chips">
                {ABOUT.interests.map((i) => <div key={i} className="chip">{i}</div>)}
              </div>
            </div>

            <div className="about-actions">
              {/* Server component: no event handlers. Without a CV the button links back to #about. */}
              <a href={CV_URL || '#about'} {...(CV_URL ? { download: true } : {})} className="btn-theme btn-theme-md btn-base-bg text-uppercase">
                {ABOUT.cta}
              </a>
              <a href="#contact" className="btn-theme btn-theme-md btn-default-bg text-uppercase">Let’s talk</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

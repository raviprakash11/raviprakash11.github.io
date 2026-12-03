import ParallaxBanner from '@/components/ui/ParallaxBanner';
import { BANNER, SITE } from '@/data/content';

export default function Banner() {
  return (
    <ParallaxBanner image={SITE.parallaxImage}>
      <div className="outcomes">
        <div className="container content-lg">
          <div className="outcomes-head">
            <div className="eyebrow eyebrow-light">{BANNER.eyebrow}</div>
            <h2>{BANNER.title}</h2>
            <p>{BANNER.text}</p>
          </div>
          <div className="row outcomes-row">
            {BANNER.items.map((o, i) => (
              <div key={o.title} className="col-sm-4">
                <div className="outcome">
                  <div className="outcome-top">
                    <i className={`outcome-icon ${o.icon}`} />
                    <div className="outcome-num">{String(i + 1).padStart(2, '0')}</div>
                  </div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ParallaxBanner>
  );
}

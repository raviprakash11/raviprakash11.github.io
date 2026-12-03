import WowImage from '@/components/ui/WowImage';
import { PROJECTS, PROJECTS_INTRO } from '@/data/content';

export default function Work() {
  return (
    <div id="work">
      <div className="container content-lg">
        <div className="row margin-b-40">
          <div className="col-sm-6">
            <h2>{PROJECTS_INTRO.title}</h2>
            <p>{PROJECTS_INTRO.text}</p>
          </div>
        </div>
        <div className="row">
          {PROJECTS.map((p) => (
            <div key={p.title} className="col-sm-4 sm-margin-b-50">
              <div className="margin-b-20"><WowImage src={p.image} alt="Latest Products Image" /></div>
              <h4>
                <a href={p.repo} target="_blank" rel="noopener noreferrer">{p.title}</a>{' '}
                <span className="text-uppercase margin-l-20">{p.tag}</span>
              </h4>
              <p>{p.text}</p>
              <a className="link" href={p.demo} target="_blank" rel="noopener noreferrer">Learn More</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

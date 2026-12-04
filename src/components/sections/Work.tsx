import SectionHead from '@/components/ui/SectionHead';
import WowImage from '@/components/ui/WowImage';
import { PROJECTS, PROJECTS_INTRO } from '@/data/content';

export default function Work() {
  return (
    <div id="projects" className="projects">
      <div className="container content-lg">
        <SectionHead {...PROJECTS_INTRO} />
        <div className="row projects-row">
          {PROJECTS.map((p) => (
            <div key={p.title} className="col-sm-4 sm-margin-b-50">
              <div className="project-card">
                <WowImage src={p.image} alt={`${p.title} preview`} />
                <div className="project-body">
                  <div className="chip project-tag">{p.tag}</div>
                  <h4><a href={p.repo} target="_blank" rel="noopener noreferrer">{p.title}</a></h4>
                  <p>{p.text}</p>
                  <a className="link" href={p.demo} target="_blank" rel="noopener noreferrer">Learn More</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

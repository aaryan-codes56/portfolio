import { Link } from 'react-router-dom';
import ProjectImage from '../ProjectImage/ProjectImage';
import { Icon } from '../Icon/Icon';
import { RevealMedia } from '../Reveal/Reveal';
import './ProjectCard.css';

// Compact version of FeaturedProject, used in the "More projects" grid.
export default function ProjectCard({ project }) {
  const caseStudy = `/projects/${project.slug}`;

  return (
    <article className="card">
      <RevealMedia className="card__media">
        <Link to={caseStudy} tabIndex={-1} aria-hidden="true" data-cursor="Open case study">
          <ProjectImage image={project.image} sizes="(min-width: 48rem) min(34rem, 46vw), calc(100vw - 2.5rem)" className="card__image" />
        </Link>
      </RevealMedia>
      <h4 className="card__title"><Link to={caseStudy}>{project.title}</Link></h4>
      <p className="card__meta">{project.meta}</p>
      <p className="card__summary">{project.summary}</p>
      <ul className="card__links">
        <li><Link className="text-link" to={caseStudy}>Read the case study</Link></li>
        {project.video && <li><Link className="text-link" to={`${caseStudy}#demo`}>Watch the demo</Link></li>}
        {project.links.live && (
          <li>
            <a className="text-link" href={project.links.live} target="_blank" rel="noreferrer">
              {project.liveLabel ?? 'Live site'} <Icon name="external" size={14} />
            </a>
          </li>
        )}
      </ul>
    </article>
  );
}

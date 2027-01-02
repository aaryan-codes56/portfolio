import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon/Icon';
import DemoVideo from '../components/DemoVideo/DemoVideo';
import PredictorDemo from '../components/PredictorDemo/PredictorDemo';
import ProjectImage from '../components/ProjectImage/ProjectImage';
import { RevealHeading, RevealMedia } from '../components/Reveal/Reveal';
import { projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import NotFound from './NotFound';
import './CaseStudy.css';

function CaseStudyContent({ project, next }) {
  useDocumentMeta(`${project.title} | Aaryan Krishna`, project.summary);
  const images = [project.image, ...(project.gallery ?? [])];

  return (
    <article className="case page">
      <Link className="text-link case__back" to="/#work">All projects</Link>
      <RevealHeading as="h1" className="case__title">{project.title}</RevealHeading>
      <p className="case__summary">{project.summary}</p>

      <dl className="case__facts">
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        <div><dt>When</dt><dd>{project.date}</dd></div>
        <div><dt>Built with</dt><dd>{project.stack.join(', ')}</dd></div>
      </dl>

      <ul className="case__links">
        {project.links.live && (
          <li><a className="button button--primary" href={project.links.live} target="_blank" rel="noreferrer">{project.liveLabel ?? 'Open live site'} <Icon name="external" /></a></li>
        )}
        {project.video && <li><a className="button button--primary" href="#demo">Watch the demo</a></li>}
        <li><a className={`button ${project.links.live || project.video ? 'button--secondary' : 'button--primary'}`} href={project.links.code} target="_blank" rel="noreferrer">View code <Icon name="external" /></a></li>
        {project.links.report && (
          <li><a className="button button--secondary" href={project.links.report} target="_blank" rel="noreferrer">Read the report <Icon name="external" /></a></li>
        )}
      </ul>

      {project.video ? (
        <DemoVideo video={project.video} />
      ) : (
        <figure className="case__figure">
          <ProjectImage image={images[0]} sizes="min(70rem, calc(100vw - 2.5rem))" loading="eager" />
        </figure>
      )}

      <div className="case__body">
        <section>
          <h2>The problem</h2>
          <p>{project.problem}</p>
        </section>
        <section>
          <h2>What it does</h2>
          <p>{project.what}</p>
        </section>
        {project.contribution && (
          <section>
            <h2>My contribution</h2>
            <p>{project.contribution}</p>
          </section>
        )}
        <section>
          <h2>How it works</h2>
          <ol className="case__steps">
            {project.trace.map((step) => (
              <li key={step.label}>
                <h3>{step.label}</h3>
                <code>{step.code}</code>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>
        {project.demo === 'predictor' && (
          <section>
            <h2>Try the 2-bit predictor</h2>
            <p>Decide what each branch does and watch the counter learn. Once it has seen a loop, only the exit catches it out.</p>
            <PredictorDemo />
          </section>
        )}
        <section>
          <h2>Key features</h2>
          <ul className="case__list">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </section>
        <section>
          <h2>Technical challenges</h2>
          {project.challenges.map((challenge) => (
            <div className="case__challenge" key={challenge.title}>
              <h3>{challenge.title}</h3>
              <p>{challenge.body}</p>
            </div>
          ))}
        </section>
        {project.change && (
          <section>
            <h2>What I would change</h2>
            <p>{project.change}</p>
          </section>
        )}
      </div>

      {images.slice(1).map((image) => (
        <RevealMedia className="case__figure" key={image.name}>
          <ProjectImage image={image} sizes="min(70rem, calc(100vw - 2.5rem))" />
        </RevealMedia>
      ))}

      <nav className="case__next" aria-label="Next project">
        <span>Next project</span>
        <Link to={`/projects/${next.slug}`}>{next.title}</Link>
      </nav>
    </article>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) return <NotFound />;

  const next = projects[(index + 1) % projects.length];
  return <CaseStudyContent project={projects[index]} next={next} />;
}

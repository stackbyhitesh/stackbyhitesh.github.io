import { useMemo, useState } from 'react';
import Tag from './TechIcon';
import ProjectVisual from './ProjectVisual';
import Reveal, { stagger } from './Reveal';
import Section, { SectionHead } from './Section';
import { projects } from '../data';
import { companyLogo } from '../lib/companyLogos';
import { ALL, filterProjects, projectCategories } from '../lib/projects';

/** Case studies: a diagram of how it works, where and when it was built, the headline result, and the story behind it. */
export default function Projects() {
  const [category, setCategory] = useState(ALL);
  const categories = useMemo(() => projectCategories(projects), []);
  const shown = useMemo(() => filterProjects(projects, category), [category]);

  return (
    <Section id="projects">
      <SectionHead title="Projects" lead="Things I built, how they work, and what changed because of them" />
      <div className="filters print-hide" role="group" aria-label="Filter projects by topic">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <p className="sr-only" role="status">Showing {shown.length} of {projects.length} projects</p>
      <div className="projects">
        {shown.map((p, i) => (
          <Reveal
            as="article"
            id={`project-${p.slug}`}
            className={`pcard${i === 0 && category === ALL ? ' pcard--lead' : ''}`}
            delay={stagger(i)}
            key={p.slug}
          >
            <figure className="pcard__visual">
              <ProjectVisual kind={p.visual} label={`Diagram: ${p.title}`} />
            </figure>
            <div className="pcard__body">
              <p className="pcard__meta">
                <span className="pcard__logos" aria-hidden="true">
                  {p.companies.map((c) => {
                    const src = companyLogo(c);
                    return src ? <img key={c} src={src} alt="" width={22} height={22} loading="lazy" decoding="async" /> : null;
                  })}
                </span>
                <span className="pcard__where">{p.companies.join(', ')}</span>
                <time className="pcard__when">{p.period}</time>
              </p>
              <h3>{p.title}</h3>
              <p className="pcard__text">{p.text}</p>
              <p className="pcard__result"><strong>{p.big}</strong><span>{p.bigLabel}</span></p>
              <dl className="pcard__story">
                <div><dt>Challenge</dt><dd>{p.challenge}</dd></div>
                <div><dt>Approach</dt><dd>{p.approach}</dd></div>
                <div className="pcard__story--win"><dt>Outcome</dt><dd>{p.outcome}</dd></div>
              </dl>
              <div className="tag-list">{p.tags.map((t) => <Tag key={t} name={t} />)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

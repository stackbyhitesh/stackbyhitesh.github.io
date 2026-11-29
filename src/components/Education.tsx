import Icon from './icons';
import Reveal, { stagger } from './Reveal';
import Section, { SectionHead } from './Section';
import { education } from '../data';

const years = (n: number) => `${n} year${n === 1 ? '' : 's'}`;

/** The degrees as a short path, oldest first: bachelor's, then master's. */
export default function Education() {
  return (
    <Section id="edu" divider={false} className="section--tight">
      <SectionHead title="Where I studied" lead="Two degrees in Information Technology, University of Mumbai" />
      <ol className="edu">
        {education.map((d, i) => (
          <Reveal as="li" className="edu__card" delay={stagger(i)} key={d.abbr}>
            <div className="edu__top">
              <span className="edu__icon" aria-hidden="true"><Icon name="cap" size={22} /></span>
              <p className="edu__level">{d.degree} ({d.abbr})</p>
              <p className="edu__years">
                <time>{d.startYear}</time> – <time>{d.endYear}</time>
              </p>
            </div>
            <h3>{d.field}</h3>
            <p className="edu__school">
              <Icon name="building" size={16} />
              <span>{d.college ? <><strong>{d.college}</strong>, {d.university}</> : <strong>{d.university}</strong>}</span>
            </p>
            <p className="edu__length">{years(d.endYear - d.startYear)} of study</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

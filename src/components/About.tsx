import photo from '../assets/hitesh-themed-themed.jpg';
import Icon from './icons';
import Reveal, { stagger } from './Reveal';
import Section, { SectionHead } from './Section';
import Trust from './Trust';
import { badges, profile, services, strengths } from '../data';
import { getExperience } from '../lib/experience';

const SERVICE_ICONS = ['bolt', 'users', 'shield', 'code'] as const;

export default function About() {
  const experience = getExperience();
  return (
    <Section id="about">
      <SectionHead title="Full-stack delivery, with a performance mindset" lead="Who I am and how I work" />
      <div className="about">
        <Reveal as="aside" className="about__photo">
          <div className="about__arch">
            <img src={photo} alt="Hitesh Chaudhari, senior full-stack software engineer in Bengaluru" width="460" height="575" loading="lazy" decoding="async" />
          </div>
          <div className="about__card">
            <span className="about__status"><span className="status-dot" aria-hidden="true" />{profile.status}</span>
            <span className="about__name">{profile.name}</span>
            <span className="about__role">Senior Software Engineer · Tech Lead</span>
            <span className="about__loc"><Icon name="home" size={14} />{profile.location}, from {profile.hometown}</span>
            <dl className="about__facts">
              <div><dt>{experience.years}+</dt><dd>years of experience</dd></div>
              {badges.slice(0, 2).map(([n, label]) => (
                <div key={label}><dt>{n}</dt><dd>{label}</dd></div>
              ))}
            </dl>
          </div>
        <Reveal as="aside" className="about__photo">
          <div className="about__arch">
            <img src={photo} alt="Hitesh Chaudhari, senior full-stack software engineer in Bengaluru" width="460" height="575" loading="lazy" decoding="async" />
          </div>
          <div className="about__card">
            <span className="about__status"><span className="status-dot" aria-hidden="true" />{profile.status}</span>
            <span className="about__name">{profile.name}</span>
            <span className="about__role">Senior Software Engineer · Tech Lead</span>
            <span className="about__loc"><Icon name="home" size={14} />{profile.location}, from {profile.hometown}</span>
            <dl className="about__facts">
              <div><dt>{experience.years}+</dt><dd>years of experience</dd></div>
              {badges.slice(0, 2).map(([n, label]) => (
                <div key={label}><dt>{n}</dt><dd>{label}</dd></div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal className="about__copy">
          <p className="about__lead">
            I care about how software feels <em>under real load</em>.
          </p>
          <p>
            With {experience.phrase} of experience, I've shipped enterprise web and mobile products, led a team of 6,
            and worked with customers to turn requirements into production systems.
          </p>

          <div className="about__now glass">
            <span className="about__now-label"><span className="status-dot" aria-hidden="true" />Right now</span>
            <p>
              Senior Software Engineer at <strong>OpenText</strong>, owning a large enterprise data platform end to end:
              Node.js APIs and Redis caching underneath, a fast, accessible interface on top, with AI coding tools in my daily workflow.
            </p>
          </div>
          <div className="about__now glass">
            <span className="about__now-label">Before</span>
            <p>
              Led a team of 6 at <strong>Bajaj Finserv</strong> on modules used by over 110 million people.
            </p>
          </div>

          <ul className="strengths" aria-label="Areas of strength">
            {strengths.map((s) => (
              <li key={s}><Icon name="check" size={14} />{s}</li>
            ))}
          </ul>
          <Trust />
        </Reveal>
      </div>

      <ul className="services">
        {services.map((s, i) => (
          <Reveal as="li" className="service glass" delay={stagger(i)} key={s.title}>
            <span className="service__icon" aria-hidden="true"><Icon name={SERVICE_ICONS[i % SERVICE_ICONS.length]} size={20} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <p className="service__result">{s.result}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

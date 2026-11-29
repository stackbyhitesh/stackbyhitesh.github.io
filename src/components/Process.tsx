import { useRef, useState, type KeyboardEvent } from 'react';
import Icon from './icons';
import Reveal from './Reveal';
import Section, { SectionHead } from './Section';
import { steps } from '../data';

/**
 * The five stages as a release pipeline: pick a stage to see what I do in it and one number that shows it in practice.
 * It works as tabs (arrow keys, Home and End move between stages), and every panel is in the page for search engines.
 */
export default function Process() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = steps.length - 1;

  const go = (i: number, focus = false) => {
    const n = Math.min(last, Math.max(0, i));
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last };
    if (e.key in map) { e.preventDefault(); go(map[e.key], true); }
  };

  return (
    <Section id="process">
      <SectionHead title="From requirement to reliable release" lead="Pick a stage to see what I do in it, and a number that shows it in practice" />
      <Reveal className="pipe" style={{ ['--pipe-fill' as string]: `${(active / last) * 100}%` }}>
        <div className="pipe__bar" role="tablist" aria-label="Delivery stages" onKeyDown={onKey}>
          <span className="pipe__track" aria-hidden="true"><span className="pipe__fill" /></span>
          {steps.map((s, i) => (
            <button
              key={s.title}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`stage-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`stage-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              className={`pipe__stage${i < active ? ' is-done' : ''}`}
              onClick={() => go(i)}
            >
              <span className="pipe__node"><Icon name={i < active ? 'check' : s.icon} size={18} /></span>
              <span className="pipe__name">{s.title}</span>
            </button>
          ))}
        </div>

        {steps.map((s, i) => (
          <div
            key={s.title}
            role="tabpanel"
            id={`stage-panel-${i}`}
            aria-labelledby={`stage-tab-${i}`}
            className="pipe__panel"
            hidden={active !== i}
          >
            <div className="pipe__main">
              <p className="pipe__step">Stage {i + 1} of {steps.length}</p>
              <h3>{s.title}</h3>
              <p className="pipe__lead">{s.text}</p>
              <ul className="pipe__does">
                {s.does.map((d) => (
                  <li key={d}><span className="pipe__tick" aria-hidden="true"><Icon name="check" size={14} /></span>{d}</li>
                ))}
              </ul>
              <div className="pipe__nav print-hide">
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => go(i - 1, true)} disabled={i === 0}>Back</button>
                <button type="button" className="btn btn--soft btn--sm" onClick={() => go(i + 1, true)} disabled={i === last}>
                  {i === last ? 'Released' : `Next: ${steps[i + 1].title}`}
                  {i !== last && <Icon name="arrowRight" size={15} />}
                </button>
              </div>
            </div>
            <aside className="pipe__proof" aria-label="In practice">
              <p className="pipe__proof-kicker">In practice</p>
              <p className="pipe__proof-value">{s.proof.value}</p>
              <p className="pipe__proof-label">{s.proof.label}</p>
              <p className="pipe__proof-where">{s.proof.where}</p>
            </aside>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}

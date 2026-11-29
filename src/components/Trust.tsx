import Reveal from './Reveal';
import { companies } from '../data';
import { companyLogo } from '../lib/companyLogos';

export default function Trust() {
  return (
    <Reveal as="ul" className="trusted" aria-label="Companies worked with">
      <li className="trusted__lead">Software engineering experience across</li>
      {companies.map((c) => (
        <li key={c}>
          {companyLogo(c) && <img className="trusted__logo" src={companyLogo(c)} alt="" width={22} height={22} loading="lazy" decoding="async" />}
          {c}
        </li>
      ))}
    </Reveal>
  );
}

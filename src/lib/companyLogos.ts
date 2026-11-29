import opentext from '../assets/companies/opentext.png';
import bajaj from '../assets/companies/bajaj-finserv.png';
import chetu from '../assets/companies/chetu.png';
import easynow from '../assets/companies/easynow.png';
import fleet from '../assets/companies/fleet-solution.svg';

/** Company logo for each employer, matched by the company name used in src/data.ts. */
const logos: Record<string, string> = {
  'OpenText': opentext,
  'Bajaj Finserv': bajaj,
  'Chetu India': chetu,
  'VPGP (EasyNow)': easynow,
  'EasyNow': easynow,
  'Fleet Solution': fleet,
};

export const companyLogo = (company: string): string | undefined => logos[company];

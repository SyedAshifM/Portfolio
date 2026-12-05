import { Section } from '../components/Section';
import { portfolio } from '../data/portfolio';

export const About = () => (
  <Section id="about" eyebrow="About" title="From the interface to the integration.">
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <p className="max-w-3xl text-lg leading-8 text-zinc-300">{portfolio.about}</p>
      <dl className="grid gap-5 border-l border-line pl-6">
        <div><dt className="text-sm text-zinc-400">Experience</dt><dd className="mt-1 font-medium text-white">3+ years in enterprise software</dd></div>
        <div><dt className="text-sm text-zinc-400">Current company</dt><dd className="mt-1 font-medium text-white">Sierra Digital Inc</dd></div>
        <div><dt className="text-sm text-zinc-400">Focus</dt><dd className="mt-1 font-medium text-white">Web applications, data migration, and SAP integration</dd></div>
      </dl>
    </div>
  </Section>
);

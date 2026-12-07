import { useEffect, useState } from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import { portfolio } from '../data/portfolio';

const stack = 'React & TypeScript / Python & FastAPI';

export const Hero = () => {
  const [typed, setTyped] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setTyped((count) => Math.min(count + 1, stack.length)), 55);
    const finish = window.setTimeout(() => window.clearInterval(timer), stack.length * 55 + 100);
    return () => { window.clearInterval(timer); window.clearTimeout(finish); };
  }, []);

  return (
    <section id="home" className="relative scroll-mt-24 px-5 pb-12 pt-32 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 border-b border-line pb-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
        <p className="mb-5 flex max-w-[240px] items-center gap-2 pr-2 text-xs text-zinc-400 sm:max-w-none sm:text-sm"><span className="size-2 shrink-0 rounded-full bg-emerald-500" /> Software Developer / {portfolio.location}</p>
        <h1 className="text-5xl font-semibold leading-tight text-white sm:text-7xl">{portfolio.name}</h1>
        <p className="mt-5 max-w-2xl text-2xl font-medium leading-snug text-white sm:text-3xl">Enterprise applications.<br />Connected systems. Practical solutions.</p>
        <div className="relative mt-5 max-w-xl text-sm font-medium leading-7 text-accent sm:text-base" aria-label={stack}>
          <span className="invisible" aria-hidden="true">{stack}</span>
          <span className="absolute inset-0" aria-hidden="true"><span className="motion-reduce:hidden">{stack.slice(0, typed)}</span><span className="hidden motion-reduce:inline">{stack}</span><span className="type-caret motion-reduce:hidden" /></span>
        </div>
        <p className="mt-5 max-w-xl leading-7 text-zinc-300">{portfolio.intro}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href="#projects" className="primary-action inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold">View Projects <ArrowDownRight size={17} /></a>
          <a href={portfolio.resume} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line px-5 text-sm font-semibold text-white hover:border-accent"><Download size={17} /> Download Resume</a>
        </div>
        </div>
        <div className="mx-auto w-full max-w-[260px] sm:max-w-[300px] lg:max-w-none">
          <img src={portfolio.profileImage} alt="Portrait of Syed Ashif" width={1054} height={1492} fetchPriority="high" className="aspect-[1054/1492] w-full rounded-lg border border-line object-cover" />
        </div>
      </div>
      <div className="mx-auto mt-5 flex max-w-7xl flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-400"><span>3+ years of professional experience</span><span>Sierra Digital Inc</span><span>Web applications & data integration</span></div>
    </section>
  );
};

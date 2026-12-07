import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { portfolio } from '../data/portfolio';
import { fadeUp, stagger } from '../utils/motion';

export const Skills = () => (
  <Section id="skills" eyebrow="Skills" title="A stack built through hands-on delivery.">
    <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-4">
      {portfolio.skills.map((group) => (
        <motion.div key={group.group} variants={fadeUp} className="grid min-w-0 gap-5 rounded-brand border border-line bg-panel p-5 sm:p-6 md:grid-cols-[190px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          <h3 className="text-lg font-semibold leading-7 text-white">{group.group}</h3>
          <div className="min-w-0 space-y-4 border-t border-line pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            {group.categories.map((category) => (
              <div key={category.label} className="grid min-w-0 gap-2 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-4">
                <h4 className="text-xs font-medium leading-6 text-zinc-400">{category.label}</h4>
                <ul className="flex min-w-0 flex-wrap gap-2 text-[13px] leading-5 text-zinc-300" aria-label={category.label}>
                  {category.items.map((skill) => (
                    <li key={skill} className="max-w-full rounded border border-line bg-white/[0.02] px-2.5 py-1 [overflow-wrap:anywhere]">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  </Section>
);

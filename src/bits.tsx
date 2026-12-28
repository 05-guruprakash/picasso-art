import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useInView } from 'motion/react';
import { FaArrowPointer, FaDatabase, FaDiagramProject } from 'react-icons/fa6';
import * as si from 'react-icons/si';
import { Stitches } from './extras';

export function Intro({ done }: { done: () => void }) {
  useEffect(() => { const t = setTimeout(done, 2600); return () => clearTimeout(t); }, [done]);
  const hole = 'radial-gradient(circle, transparent var(--r), #000 calc(var(--r) + 1px))';
  return (
    <motion.div className="fixed inset-0 z-50 overflow-hidden bg-paper" style={{ maskImage: hole, WebkitMaskImage: hole }}
      initial={{ '--r': '0vmax' }} exit={{ '--r': '80vmax' }} transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}>
      <motion.div className="size-full" exit={{ scale: 2.2, rotate: 25 }} transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}>
        <Stitches bloom className="size-full" />
      </motion.div>
    </motion.div>
  );
}

export function Heading({ title }: { title: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const seen = useInView(ref, { amount: 1 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (seen && n >= title.length) return;
    const t = setTimeout(() => setN(seen ? n + 1 : 0), !seen ? 0 : n ? 90 : 700);
    return () => clearTimeout(t);
  }, [seen, n, title]);
  const done = n === title.length;
  return (
    <h2 ref={ref} aria-label={title} className="relative mt-4 mb-14 w-fit border-2 border-blue bg-blue/5 px-4 py-1 text-5xl sm:text-6xl">
      <span className="invisible">{title}</span>
      <span aria-hidden="true" className="absolute top-1 left-4 whitespace-nowrap">
        <span className="relative">{title.slice(0, n)}
          <motion.span initial={false} animate={seen && !done ? { x: 0, y: 0, opacity: 1 } : { x: 90, y: 60, opacity: 0 }} transition={{ duration: 0.6 }} className="absolute top-3/4 left-full text-xl text-blue">
            <FaArrowPointer />
          </motion.span>
        </span>
      </span>
      {['-top-1.5 -left-1.5', '-top-1.5 -right-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map(p => <span key={p} className={`absolute size-3 border-2 border-blue bg-card ${p}`} />)}
    </h2>
  );
}

const groups = {
  Languages: [['Go', si.SiGo, '#00add8'], ['Java', si.SiOpenjdk, '#e76f00'], ['Python', si.SiPython, '#3776ab'], ['C++', si.SiCplusplus, '#00599c'], ['C', si.SiC, '#5c6bc0'], ['JavaScript', si.SiJavascript, '#d4a900']],
  Frameworks: [['React', si.SiReact, '#149eca'], ['Node.js', si.SiNodedotjs, '#5fa04e'], ['NestJS', si.SiNestjs, '#e0234e'], ['Gin', si.SiGin, '#008ecf'], ['Prisma', si.SiPrisma, '#5a67d8'], ['Tailwind', si.SiTailwindcss, '#06b6d4'], ['HTML5', si.SiHtml5, '#e34f26']],
  Infrastructure: [['PostgreSQL', si.SiPostgresql, '#4169e1'], ['MySQL', si.SiMysql, '#4479a1'], ['Oracle', FaDatabase, '#c74634'], ['Firebase', si.SiFirebase, '#f5820d'], ['RabbitMQ', si.SiRabbitmq, '#ff6600'], ['Docker', si.SiDocker, '#2496ed'], ['OpenTelemetry', si.SiOpentelemetry, '#f5a800']],
  Tools: [['Git', si.SiGit, '#f05032'], ['GitHub Actions', si.SiGithubactions, '#2088ff'], ['Postman', si.SiPostman, '#ff6c37'], ['Figma', si.SiFigma, '#a259ff'], ['LangFlow', FaDiagramProject, '#8b5cf6']],
} as const;

export const Stack = () => (
  <div className="space-y-6">
    {Object.entries(groups).map(([name, items]) => (
      <div key={name}>
        <p className="mb-2 text-sm text-dim">{name}</p>
        <div className="flex flex-wrap gap-2">
          {items.map(([label, Icon, color], i) => (
            <motion.span key={label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} style={{ '--c': color } as CSSProperties}
              className="flex items-center gap-2 rounded-lg border border-line bg-card px-3 py-1.5 text-sm transition-colors hover:border-(--c) hover:text-(--c)">
              <Icon />{label}
            </motion.span>
          ))}
        </div>
      </div>
    ))}
  </div>
);
import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'motion/react';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import * as fa from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { me, projects, education } from './data';
import { Flight, Intro, Planes, type Phase } from './paper';
import Graphs from './Graphs';

const nav = [['Work', fa.FaBriefcase], ['Activity', fa.FaChartSimple], ['Stack', fa.FaLayerGroup], ['About', fa.FaUser], ['Contact', fa.FaPaperPlane]] as const;
const icons: Record<string, ReactNode> = { GitHub: <fa.FaGithub />, LinkedIn: <fa.FaLinkedinIn />, LeetCode: <SiLeetcode /> };
const marks = [fa.FaBuildingColumns, fa.FaRecycle, fa.FaPeopleGroup, fa.FaChess];
const stack = {
  Languages: 'go java python cplusplus c javascript', Backend: 'nodejs nestjs prisma rabbitmq',
  Data: 'postgresql mysql oracle firebase', Frontend: 'react html5 css3 tailwindcss', Tools: 'git githubactions postman docker figma',
};
const card = 'rounded-3xl border border-line bg-card/80 backdrop-blur';
const up = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8 } };

const Links = () => (
  <div className="flex flex-wrap gap-3">
    {me.links.map(([n, url]) => <motion.a key={n} whileHover={{ y: -5 }} href={url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm hover:border-blue">{icons[n]}{n}</motion.a>)}
  </div>
);

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="mx-auto max-w-5xl px-6 py-20">
    <Flight />
    <motion.h2 {...up} className="mt-4 mb-10 font-display text-6xl">{title}</motion.h2>
    <motion.div {...up}>{children}</motion.div>
  </section>
);

function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const top = useTransform(scrollYProgress, [0, 1], ['0%', '95%']);
  return (
    <>
      <div ref={ref} className="relative space-y-6 pl-12">
        <span className="absolute inset-y-0 left-3 border-l border-dashed border-line" />
        <motion.span style={{ top }} className="absolute left-1 rotate-[135deg] text-xl text-blue"><fa.FaPaperPlane /></motion.span>
        {[...education].reverse().map(([school, course, when]) => (
          <motion.div key={school} {...up} className={`${card} p-6`}><p className="text-sm text-blue">{when}</p><h3 className="font-display text-3xl">{school}</h3><p className="text-dim">{course}</p></motion.div>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[['300+', 'LeetCode problems'], ['5', 'paper presentation podiums'], ['PDA', 'Joint Secretary, Technical']].map(([big, label]) => (
          <motion.div key={label} {...up} whileHover={{ rotate: -2, y: -6 }} className={`${card} p-6`}><div className="font-display text-5xl text-blue">{big}</div><p className="text-sm text-dim">{label}</p></motion.div>
        ))}
      </div>
      <p className="mt-6 text-sm text-dim">Also: NSO member, Lean Six Sigma Yellow Belt, Python for Data Science (NPTEL).</p>
    </>
  );
}

function Contact() {
  const [msg, setMsg] = useState('');
  return (
    <div className={`${card} p-8`}>
      <p className="mb-4 font-display text-3xl">Write a note and fold it into a plane.</p>
      <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={4} aria-label="Your message" placeholder="Hi Guru, …" className="w-full rounded-2xl border border-line bg-paper p-4 outline-none focus:border-blue" />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <a href={`mailto:${me.email}?subject=Hello%20Guru&body=${encodeURIComponent(msg)}`} className="group flex items-center gap-3 rounded-full bg-blue px-6 py-3 text-paper">
          Send by email<fa.FaPaperPlane className="transition duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-12" />
        </a>
        <Links />
      </div>
    </div>
  );
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('load');
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState('');
  const done = useCallback(() => { setPhase('fly'); setTimeout(() => setPhase('site'), 1600); }, []);
  const y = useTransform(useScroll().scrollY, [0, 600], [0, -150]);

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  useEffect(() => {
    if (phase === 'load') return;
    const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(el => spy.observe(el));
    return () => spy.disconnect();
  }, [phase]);

  const toggle = (e: MouseEvent) => {
    const { clientX: x, clientY: cy } = e;
    const flip = () => flushSync(() => { setDark(!dark); document.documentElement.dataset.theme = dark ? 'light' : 'dark'; });
    if (!document.startViewTransition) return flip();
    document.startViewTransition(flip).ready.then(() => document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${cy}px)`, `circle(150vmax at ${x}px ${cy}px)`] },
      { duration: 700, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true }} />
      <Planes phase={phase} />
      <AnimatePresence>{phase === 'load' && <Intro done={done} />}</AnimatePresence>
      {phase !== 'load' && <>
        <nav className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-fit gap-1 rounded-full border border-line bg-card/80 p-2 shadow-xl backdrop-blur-xl">
          {nav.map(([name, Icon]) => (
            <a key={name} href={`#${name}`} aria-label={name} className="relative flex items-center gap-2 px-3 py-2 text-sm sm:px-4">
              {active === name && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-blue" />}
              <span className={`relative flex items-center gap-2 ${active === name ? 'text-paper' : 'text-dim'}`}><Icon /><span className="hidden sm:inline">{name}</span></span>
            </a>
          ))}
          <button onClick={toggle} aria-label="Toggle theme" className="cursor-pointer px-3">{dark ? <fa.FaSun /> : <fa.FaMoon />}</button>
        </nav>
        <main className="pb-24">
          <motion.header style={{ y }} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.7 }}
            className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center gap-7 px-6">
            <h1 className="font-display text-[clamp(3.5rem,13vw,10rem)] leading-[0.95]">Guruprakash<br /><i className="text-blue">builds backends.</i></h1>
            <p className="max-w-md text-lg font-light text-dim">IT student at MIT, Anna University. I like solving problems and turning ideas into working software.</p>
            <Links />
          </motion.header>

          <Section id="Work" title="Work">
            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((p, i) => {
                const Mark = marks[i % marks.length];
                return (
                  <motion.article key={p.name} {...up} whileHover={{ y: -8 }} className={`${card} group relative overflow-hidden p-7 hover:border-blue`}>
                    <fa.FaPaperPlane aria-hidden="true" className="absolute bottom-4 -left-8 text-2xl text-blue transition-all duration-1000 group-hover:bottom-[85%] group-hover:left-[110%]" />
                    <span className="mb-5 grid size-16 place-items-center rounded-2xl bg-blue/10 text-3xl text-blue transition duration-500 group-hover:scale-110 group-hover:-rotate-12 group-hover:bg-blue group-hover:text-paper"><Mark /></span>
                    <h3 className="font-display text-3xl">{p.name}</h3>
                    <p className="mt-2 text-dim">{p.summary} {p.detail}</p>
                    <p className="mt-4 text-sm">{p.stack}</p>
                    <div className="mt-3 flex gap-4">
                      {p.code && <a href={p.code} aria-label="Code"><fa.FaGithub /></a>}
                      {p.live && <a href={p.live} aria-label="Live site"><fa.FaArrowUpRightFromSquare /></a>}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </Section>

          <Section id="Activity" title="Activity"><Graphs /></Section>

          <Section id="Stack" title="Stack">
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(stack).map(([group, list]) => (
                <motion.div key={group} {...up} className={`${card} p-6 first:md:col-span-2`}>
                  <h3 className="mb-4 font-display text-2xl">{group}</h3>
                  <div className="flex flex-wrap gap-3">
                    {list.split(' ').map((s, i) => (
                      <motion.div key={s} initial={{ x: -60, y: 30, rotate: -35, opacity: 0 }} whileInView={{ x: 0, y: 0, rotate: 0, opacity: 1 }} viewport={{ once: true }}
                        transition={{ type: 'spring', delay: i * 0.08 }} whileHover={{ y: -8, x: 4, rotate: 8 }} title={s} className="grid size-16 place-items-center rounded-2xl border border-line bg-white">
                        <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${s}/${s}-original.svg`} alt={s} className="size-9" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-4 text-sm text-dim">Also: Gin, OpenTelemetry, REST APIs, LangFlow, MS Excel.</p>
          </Section>

          <Section id="About" title="Flight path"><About /></Section>
          <Section id="Contact" title="Say hello"><Contact /></Section>
        </main>
      </>}
    </MotionConfig>
  );
}
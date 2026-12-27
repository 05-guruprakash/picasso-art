import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform, type MotionValue } from 'motion/react';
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
const card = 'rounded-3xl border border-line bg-card';
const up = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8 } };

const Letters = ({ text }: { text: string }) => (
  <span className="block" aria-label={text}>
    {[...text].map((c, i) => (
      <motion.span key={i} aria-hidden="true" className="inline-block whitespace-pre" initial={{ y: 60, rotate: 12, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', delay: 0.8 + i * 0.035 }} whileHover={{ y: -14, rotate: -6, color: 'var(--blue)', transition: { duration: 0.15 } }}>{c}</motion.span>
    ))}
  </span>
);

const Links = () => (
  <div className="flex flex-wrap gap-3">
    {me.links.map(([n, url]) => (
      <motion.a key={n} whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }} href={url} target="_blank" rel="noreferrer" className="group flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm transition-colors hover:border-blue">
        <span className="transition duration-500 group-hover:rotate-[360deg] group-hover:text-blue">{icons[n]}</span><span className="u">{n}</span>
      </motion.a>
    ))}
  </div>
);

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['25%', '-35%']);
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);
  return (
    <section ref={ref} id={id} className="relative overflow-x-clip py-28">
      <motion.span aria-hidden="true" style={{ x }} className="pointer-events-none absolute top-6 left-0 -z-10 text-[22vw] leading-none font-bold whitespace-nowrap text-ink/[0.04]">{title}</motion.span>
      <motion.span aria-hidden="true" style={{ y }} className="absolute top-32 right-[6%] -z-10 text-6xl text-blue/20"><fa.FaPaperPlane /></motion.span>
      <div className="mx-auto max-w-5xl px-6">
        <Flight />
        <motion.h2 {...up} className="group mt-4 mb-12 w-fit text-5xl sm:text-6xl"><span className="u">{title}</span></motion.h2>
        {children}
      </div>
    </section>
  );
}

function Card({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const p = projects[i], Mark = marks[i % marks.length];
  const scale = useTransform(progress, [i / projects.length, 1], [1, 1 - (projects.length - 1 - i) * 0.05]);
  return (
    <motion.article style={{ scale, top: 90 + i * 22 }} className={`${card} group sticky mb-24 grid min-h-80 origin-top gap-8 overflow-hidden p-8 shadow-2xl shadow-black/10 sm:grid-cols-[1fr_200px] sm:p-12`}>
      <div>
        <h3 className="w-fit text-4xl"><span className="u">{p.name}</span></h3>
        <p className="mt-4 text-lg text-dim">{p.summary} {p.detail}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.split(', ').map(s => <motion.span key={s} whileHover={{ y: -4, rotate: -4 }} className="rounded-full border border-line px-3 py-1 text-xs">{s}</motion.span>)}
        </div>
        <div className="mt-5 flex gap-5 text-sm">
          {p.code && <a href={p.code} className="u">Code</a>}
          {p.live && <a href={p.live} className="u">Live site</a>}
        </div>
      </div>
      <div className="relative order-first grid h-40 place-items-center self-center sm:order-none">
        {[0, 1, 2].map(k => <span key={k} className="absolute size-32 rounded-3xl border border-blue/30 bg-blue/5 transition duration-700 group-hover:[rotate:var(--r)]" style={{ '--r': `${(k + 1) * 15}deg` } as React.CSSProperties} />)}
        <span className="relative text-5xl text-blue transition duration-700 group-hover:scale-125"><Mark /></span>
        <fa.FaPaperPlane aria-hidden="true" className="absolute bottom-0 left-0 text-blue opacity-0 transition-all duration-1000 group-hover:bottom-full group-hover:left-full group-hover:opacity-100" />
      </div>
    </motion.article>
  );
}

function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return <div ref={ref}>{projects.map((p, i) => <Card key={p.name} i={i} progress={scrollYProgress} />)}</div>;
}

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.12, 1]);
  return <motion.span style={{ opacity }}>{w} </motion.span>;
}

function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = "I started in paper technology and finished first in my class. Now I study IT at MIT, Anna University, and build backends that handle real problems.".split(' ');
  return (
    <>
      <p ref={ref} className="text-3xl leading-snug font-medium tracking-tight sm:text-5xl">
        {words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}
      </p>
      <div className="mt-16 grid gap-5 [perspective:1000px] sm:grid-cols-2">
        {[...education].reverse().map(([school, course, when], i) => (
          <motion.div key={school} initial={{ rotateY: i ? 70 : -70, opacity: 0 }} whileInView={{ rotateY: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} whileHover={{ y: -8 }} className={`${card} group p-7`}>
            <p className="text-sm text-blue">{when}</p><h3 className="my-2 text-2xl"><span className="u">{school}</span></h3><p className="text-dim">{course}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {[['300+', 'LeetCode problems'], ['5', 'paper presentation podiums'], ['PDA', 'Joint Secretary, Technical']].map(([big, label], i) => (
          <motion.div key={label} initial={{ scale: 0.5, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', delay: i * 0.15 }} whileHover={{ rotate: -3 }} className={`${card} p-7`}>
            <div className="text-5xl font-extralight text-blue">{big}</div><p className="text-sm text-dim">{label}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-sm text-dim">Also: NSO member, Lean Six Sigma Yellow Belt, Python for Data Science (NPTEL).</p>
    </>
  );
}

function Contact() {
  const [msg, setMsg] = useState('');
  return (
    <motion.div {...up} className={`${card} p-8`}>
      <p className="mb-4 text-2xl font-medium">Write a note and fold it into a plane.</p>
      <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={4} aria-label="Your message" placeholder="Hi Guru, …" className="w-full rounded-2xl border border-line bg-paper p-4 transition outline-none focus:border-blue focus:shadow-lg focus:shadow-blue/15" />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <a href={`mailto:${me.email}?subject=Hello%20Guru&body=${encodeURIComponent(msg)}`} className="group flex items-center gap-3 rounded-full bg-blue px-6 py-3 text-white">
          Send by email<fa.FaPaperPlane className="transition duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-12" />
        </a>
        <Links />
      </div>
    </motion.div>
  );
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('load');
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState('');
  const done = useCallback(() => { setPhase('fly'); setTimeout(() => setPhase('site'), 1600); }, []);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -180]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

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
        <nav className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-fit gap-1 rounded-full border border-line bg-card/70 p-2 shadow-xl backdrop-blur-2xl">
          {nav.map(([name, Icon]) => (
            <a key={name} href={`#${name}`} aria-label={name} className="relative flex items-center px-3 py-2 text-sm transition hover:-translate-y-1 sm:px-4">
              {active === name && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-blue" />}
              <span className={`relative flex items-center gap-2 ${active === name ? 'text-white' : 'text-dim'}`}><Icon /><span className="hidden sm:inline">{name}</span></span>
            </a>
          ))}
          <button onClick={toggle} aria-label="Toggle theme" className="cursor-pointer px-3">{dark ? <fa.FaSun /> : <fa.FaMoon />}</button>
        </nav>
        <main className="relative isolate pb-24">
          <motion.header style={{ y, opacity: fade }} className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center gap-8 px-6">
            <h1 className="text-[clamp(3rem,11vw,8.5rem)] leading-[1.02]"><Letters text="Guruprakash" /><span className="text-dim"><Letters text="builds backends." /></span></h1>
            <p className="max-w-md text-lg font-light text-dim">IT student at MIT, Anna University. I like solving problems and turning ideas into working software.</p>
            <Links />
          </motion.header>

          <Section id="Work" title="Work"><Work /></Section>
          <Section id="Activity" title="Activity"><motion.div {...up}><Graphs /></motion.div></Section>
          <Section id="Stack" title="Stack">
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(stack).map(([group, list]) => (
                <motion.div key={group} {...up} className={`${card} p-6 first:md:col-span-2`}>
                  <h3 className="mb-4 text-xl">{group}</h3>
                  <div className="flex flex-wrap gap-3">
                    {list.split(' ').map((s, i) => (
                      <motion.div key={s} initial={{ x: -60, rotate: -35, opacity: 0 }} whileInView={{ x: 0, rotate: 0, opacity: 1 }} viewport={{ once: true }}
                        transition={{ type: 'spring', delay: i * 0.08 }} whileHover={{ y: -8, rotate: 8, scale: 1.12 }} title={s} className="grid size-16 place-items-center rounded-2xl border border-line bg-white">
                        <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${s}/${s}-original.svg`} alt={s} className="size-9" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-4 text-sm text-dim">Also: Gin, OpenTelemetry, REST APIs, LangFlow, MS Excel.</p>
          </Section>
          <Section id="About" title="About"><About /></Section>
          <Section id="Contact" title="Say hello"><Contact /></Section>
        </main>
      </>}
    </MotionConfig>
  );
}
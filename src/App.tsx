import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import * as fa from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { me, education } from './data';
import { Flight, Planes, type Phase } from './paper';
import { Guide, Hero, Intro } from './extras';
import Work from './Work';
import Graphs from './Graphs';

const icons: Record<string, ReactNode> = { GitHub: <fa.FaGithub />, LinkedIn: <fa.FaLinkedinIn />, LeetCode: <SiLeetcode /> };
const stack = {
  Languages: 'go java python cplusplus c javascript', Backend: 'nodejs nestjs prisma rabbitmq',
  Data: 'postgresql mysql oracle firebase', Frontend: 'react html5 css3 tailwindcss', Tools: 'git githubactions postman docker figma',
};
const card = 'rounded-3xl border border-line bg-card';
const up = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8 } };

const Links = () => (
  <div className="flex flex-wrap gap-3">
    {me.links.map(([n, url]) => (
      <motion.a key={n} whileTap={{ scale: 0.95 }} href={url} target="_blank" rel="noreferrer" className="group flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm">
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
          <motion.div key={school} initial={{ rotateY: i ? 70 : -70, opacity: 0 }} whileInView={{ rotateY: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className={`${card} group p-7`}>
            <p className="text-sm text-blue">{when}</p><h3 className="my-2 text-2xl"><span className="u">{school}</span></h3><p className="text-dim">{course}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {[['300+', 'LeetCode problems'], ['5', 'paper presentation podiums'], ['PDA', 'Joint Secretary, Technical']].map(([big, label], i) => (
          <motion.div key={label} initial={{ scale: 0.5, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', delay: i * 0.15 }} className={`${card} p-7`}>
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
      <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={4} aria-label="Your message" placeholder="Hi Guru, …" className="w-full rounded-2xl border border-line bg-paper p-4 outline-none focus:border-blue" />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <a href={`mailto:${me.email}?subject=Hello%20Guru&body=${encodeURIComponent(msg)}`} className="group flex items-center gap-3 rounded-full bg-blue px-6 py-3 text-white">
          Send by email<fa.FaPaperPlane className="transition duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
        </a>
        <Links />
      </div>
    </motion.div>
  );
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('load');
  const [dark, setDark] = useState(false);
  const done = useCallback(() => { setPhase('fly'); setTimeout(() => setPhase('site'), 1600); }, []);

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);

  const toggle = (e: MouseEvent) => {
    const { clientX: x, clientY: y } = e;
    const flip = () => flushSync(() => { setDark(!dark); document.documentElement.dataset.theme = dark ? 'light' : 'dark'; });
    if (!document.startViewTransition) return flip();
    document.startViewTransition(flip).ready.then(() => document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(150vmax at ${x}px ${y}px)`] },
      { duration: 700, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true }} />
      <Planes phase={phase} />
      <AnimatePresence>{phase === 'load' && <Intro done={done} />}</AnimatePresence>
      {phase !== 'load' && <>
        <Guide />
        <button onClick={toggle} aria-label="Toggle theme" className="fixed right-4 bottom-4 z-40 cursor-pointer rounded-full border border-line bg-card p-4 shadow-xl">{dark ? <fa.FaSun /> : <fa.FaMoon />}</button>
        <main className="relative isolate pb-24">
          <Hero />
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
                        transition={{ type: 'spring', delay: i * 0.08 }} title={s} className="grid size-16 place-items-center rounded-2xl border border-line bg-white">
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
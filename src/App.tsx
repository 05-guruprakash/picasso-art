import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { FaEnvelope, FaGithub, FaLinkedinIn, FaMoon, FaSun } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { me, education } from './data';
import { Flight, Planes, type Phase } from './paper';
import { Hero } from './extras';
import { Heading, Intro, Stack } from './bits';
import { Guide } from './Doc';
import Work from './Work';
import Graphs from './Graphs';
import Bookshelf from './Bookshelf';
import AboutBoxes from './AboutBoxes';
import Visitors from './Visitors';
import Contact from './Contact';
import Footer from './Footer';
import Billboard from './Billboard';

const icons: Record<string, ReactNode> = { GitHub: <FaGithub />, LinkedIn: <FaLinkedinIn />, LeetCode: <SiLeetcode /> };
const card = 'rounded-3xl border border-line bg-card p-7';

const Links = () => (
  <div className="flex flex-wrap gap-3">
    <a href={`mailto:${me.email}`} className="flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-sm text-white"><FaEnvelope />Email me</a>
    {me.links.map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm hover:border-blue hover:text-blue">{icons[n]}{n}</a>)}
  </div>
);

const Section = ({ id, title = id, children }: { id: string; title?: string; children: ReactNode }) => (
  <section id={id} className="mx-auto max-w-5xl px-6 py-10 [&>h2]:!mb-7 [&#Contact]:pb-0"><Flight /><Heading title={title} />{children}</section>
);

export default function App() {
  const [phase, setPhase] = useState<Phase>('load');
  const [dark, setDark] = useState(false);
  const done = useCallback(() => { setPhase('fly'); setTimeout(() => setPhase('site'), 1600); }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true }} />
      <Planes phase={phase} />
      <AnimatePresence>{phase === 'load' && <Intro done={done} />}</AnimatePresence>
      {phase !== 'load' && <>
        <Guide />
        <button onClick={() => setDark(!dark)} aria-label="Toggle theme" className="fixed right-4 bottom-4 z-40 cursor-pointer rounded-full border border-line bg-card p-4 shadow-xl">{dark ? <FaSun /> : <FaMoon />}</button>
        <main>
          <motion.div initial={{ opacity: 0, scale: 1.2, filter: 'blur(18px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}><Hero /></motion.div>
          <Section id="Work"><Work /></Section>
          <Section id="Activity"><Graphs /></Section>
          <Section id="Stack"><Stack /></Section>
          <Section id="Bookshelf"><Bookshelf /></Section>
          <Section id="About">
            <div className="grid gap-5 sm:grid-cols-2">
              {[...education].reverse().map(([school, course, when], i) => (
                <motion.div key={school} initial={{ opacity: 0, x: i ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} className={card}><p className="text-sm text-blue">{when}</p><h3 className="my-2 text-2xl">{school}</h3><p className="text-dim">{course}</p></motion.div>
              ))}
            </div>
            <AboutBoxes />
          </Section>
          <Section id="Billboard"><Billboard /></Section>
          <Section id="Visitors"><Visitors /></Section>
          <Section id="Contact" title="Say hello"><p className="mb-6 text-xl">Open to internships and interesting projects.</p><Contact /><Links /></Section>
        </main>
        <Footer />
      </>}
    </MotionConfig>
  );
}
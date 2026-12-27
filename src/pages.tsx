import { useState, type MouseEvent } from 'react';
import { me, projects, education, skills, highlights } from './data';

type Props = { go: (e: MouseEvent, to: string) => void };

const Projects = ({ items }: { items: typeof projects }) => (
  <div className="list">
    {items.map(p => (
      <details key={p.name} className="card">
        <summary>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          <code>{p.stack}</code>
        </summary>
        <p>{p.role}. {p.detail}</p>
        {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site</a>}{' '}
        {p.code && <a href={p.code} target="_blank" rel="noreferrer">Source code</a>}
      </details>
    ))}
  </div>
);

function Actions() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="actions">
      <a className="btn primary" href={`mailto:${me.email}`}>Send an email</a>
      <button className="btn" onClick={() => navigator.clipboard.writeText(me.email).then(() => setCopied(true))}>
        {copied ? 'Copied' : 'Copy email'}
      </button>
      {me.resume && <a className="btn" href={me.resume}>Résumé</a>}
      {me.links.map(([name, url]) => <a key={name} className="btn" href={url} target="_blank" rel="noreferrer">{name}</a>)}
    </div>
  );
}

export const Home = ({ go }: Props) => (
  <>
    <header className="hero card">
      <div className="trace" aria-hidden="true"><i /><i /><i /><i /></div>
      <h1>{me.name}</h1>
      <p>Backend developer and IT student at MIT, Anna University. I like solving problems and turning ideas into working software.</p>
      <Actions />
    </header>
    <section>
      <h2>Selected projects</h2>
      <Projects items={projects.slice(0, 2)} />
      <p><a href="/work" onClick={e => go(e, '/work')}>See all projects</a></p>
    </section>
  </>
);

export const Work = (_: Props) => (
  <section>
    <h1>Work</h1>
    <Projects items={projects} />
  </section>
);

export const About = (_: Props) => (
  <>
    <section>
      <h1>About</h1>
      <p>I'm curious by default, with a strong base in data structures, core computer science and backend engineering.</p>
      {education.map(([school, course, when]) => (
        <div key={school} className="row"><h3>{school}</h3><p>{course}</p><code>{when}</code></div>
      ))}
    </section>
    <section>
      <h2>Skills</h2>
      {Object.entries(skills).map(([k, v]) => <div key={k} className="row"><h3>{k}</h3><p>{v}</p></div>)}
    </section>
    <section>
      <h2>Highlights</h2>
      <ul>{highlights.map(h => <li key={h}>{h}</li>)}</ul>
    </section>
  </>
);

export const Contact = (_: Props) => (
  <section>
    <h1>Get in touch</h1>
    <p>I'm open to software engineering internships and interesting projects.</p>
    <Actions />
  </section>
);
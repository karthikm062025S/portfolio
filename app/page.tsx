import { Fragment, type CSSProperties, type ReactNode } from "react";
import { CopyEmail } from "./components/CopyEmail";
import { Arch } from "./components/Arch";
import { DiagramPause } from "./components/DiagramPause";
import { Icon } from "./components/Icon";
import { Mark } from "./components/Mark";
import { ThemeToggle } from "./components/ThemeToggle";
import { experience, footer, golf, identity, links, nav, projects, stack, type ProjectLink, type Story as StoryLines, type Tag } from "./content";

const external = { target: "_blank", rel: "noopener" } as const;
const mail = { href: links.compose, ...external, "aria-label": `Email ${links.email} (opens Gmail in a new tab)` };
// Experience rows arrive one after another; the delay stops growing at the fifth row.
const stagger = (i: number) => ({ "--i": Math.min(i, 4) }) as CSSProperties;

function Tags({ items, label }: { items: Tag[]; label: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((t) => <li key={t.label}>{t.mark ? <Mark name={t.mark} /> : t.glyph && <Icon name={t.glyph} />}{t.label}</li>)}
    </ul>
  );
}

// The row's lead tag, visible while the row is closed.
function Lead({ tag }: { tag: Tag }) {
  return <span className="r-lead">{tag.mark ? <Mark name={tag.mark} /> : tag.glyph && <Icon name={tag.glyph} />}{tag.label}</span>;
}

// A project's Live / Code links. Closed rows show them under the row; an open row shows them at the top of its body instead.
function PLinks({ links }: { links: ProjectLink[] }) {
  return (
    <ul className="plinks">
      {links.map((l) => (
        <li key={l.href}><a href={l.href} {...external} aria-label={l.aria}>{l.label}<Icon name="arrow-up-right" /></a></li>
      ))}
    </ul>
  );
}

// The row's story: label column, then the line.
function Story({ lines }: { lines: StoryLines }) {
  return (
    <dl className="story">
      {lines.map((l) => <div key={l.label}><dt className="label">{l.label}</dt><dd>{l.text}</dd></div>)}
    </dl>
  );
}

// "+" that turns into an "x" when the row is open; CSS does the turn.
const toggle = <span className="pm" aria-hidden="true"><Icon name="plus" /></span>;

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  const h = `h-${title.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <section className="sec" id={id} aria-labelledby={h}>
      <div className="col">
        <h2 className="head reveal" id={h}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const [first, ...rest] = identity.name.split(" ");
  return (
    <>
      <header className="nav">
        <div className="nav-in">
          {/* The KM mark: ink strokes, burnt-orange counter. The site's one brand mark (favicon, og image, here). */}
          <a className="logo" href="#" aria-label={`${identity.name}, back to top`}>
            <svg viewBox="0 0 75.648 64" aria-hidden="true">
              <polygon points="13.074,32 33.648,2.175 33.648,61.825" fill="var(--orange)" />
              <g fill="none" stroke="currentColor" strokeWidth="10" strokeMiterlimit="30">
                {/* Strokes overrun the viewBox on purpose: the svg's overflow clip cuts every end flat at the top and bottom. */}
                <path d="M5 -10V74M35.696 -9.6L7 32L35.696 73.6M38.648 74V-10M38.648 0L54.648 23.195L70.648 0M70.648 -10V74" />
              </g>
            </svg>
          </a>
          {/* Docks once the hero name has scrolled under the nav (html.docked, set in the boot script). */}
          <div className="nav-name"><a href="#" aria-label={`${identity.name}, back to top`}>{first}{" "}{rest.join(" ")}</a></div>
          <nav aria-label="Sections">
            <ul>{nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul>
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main>
        <section className="hero" aria-label="Introduction">
          <div className="col">
            <p className="kicker label">{identity.kicker}</p>
            <h1 className="name"><span><span>{first}</span></span> <span><span>{rest.join(" ")}</span></span></h1>
            <p className="line">
              {identity.lead}
              {/* The three fields share one line from tablet up; on a phone they break only between fields. */}
              <span className="fields">
              {identity.fields.map((f, i) => (
                <Fragment key={f.label}>{i > 0 && " "}<span className="field" style={{ "--i": i } as CSSProperties}>
                  {i === identity.fields.length - 1 && "and "}
                  <Icon name={f.glyph} />{f.label}{i < identity.fields.length - 1 ? "," : "."}
                </span></Fragment>
              ))}
              </span>
            </p>
            <p className="sub">{identity.sub}</p>
            <ul className="hlinks" aria-label="Contact">
              <li><a className="pill" {...mail}><Icon name="envelope" />Email</a></li>
              <li><a href={links.github} {...external} aria-label="GitHub (opens in a new tab)"><Icon name="github-logo" />GitHub</a></li>
              <li><a href={links.linkedin} {...external} aria-label="LinkedIn (opens in a new tab)"><Icon name="linkedin-logo" />LinkedIn</a></li>
            </ul>
          </div>
        </section>

        <Section id="experience" title="Experience">
          <ul className="rows">
            {experience.map((r, i) => (
              <li key={r.place} className="reveal" style={stagger(i)}>
                {r.story || r.lines ? (
                  <details>
                    <summary>
                      <span className="r-date label">{r.date}</span>
                      <span className="r-title"><b>{r.place}</b> <span className="muted">· {r.role}</span></span>
                      <span className="r-plain">{r.plain}</span>
                      {r.tag && <Lead tag={r.tag} />}
                      {toggle}
                    </summary>
                    <div className="r-body">
                      {r.story ? <Story lines={r.story} /> : r.lines?.map((l) => <p key={l}>{l}</p>)}
                    </div>
                  </details>
                ) : (
                  <div className="r-static">
                    <span className="r-date label">{r.date}</span>
                    <span className="r-title"><b>{r.place}</b> <span className="muted">· {r.role}</span></span>
                    <span className="r-plain">{r.plain}</span>
                    {r.tag && <Lead tag={r.tag} />}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Things I've built">
          <ul className="rows reveal">
            {projects.map((p) => (
              <li key={p.name} className="proj">
                <details>
                  <summary>
                    <span className="r-title"><b>{p.name}</b></span>
                    <span className="r-plain">{p.plain}</span>
                    <Lead tag={p.tag} />
                    {toggle}
                  </summary>
                  <div className="r-body">
                    <div className="r-top"><p className="note label">{p.note}</p><PLinks links={p.links} /></div>
                    <Arch d={p.arch} />
                    <Story lines={p.story} />
                    <Tags items={p.stack} label="Built with" />
                  </div>
                </details>
                <PLinks links={p.links} />
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" title="What I work with">
          <ul className="rows sk reveal">
            {stack.map((g) => (
              <li key={g.group} className="static">
                <h3 className="sk-g label">{g.group}</h3>
                <Tags items={g.items} label={g.group} />
              </li>
            ))}
          </ul>
        </Section>

        <Section id="golf" title="Off the keyboard">
          <p className="ok-line reveal">{golf}</p>
        </Section>

        <Section id="contact" title="Contact">
          <div className="reveal">
            <ul className="c-icons">
              <li><a {...mail}><Icon name="envelope" />{links.email}</a></li>
              <li><CopyEmail email={links.email} /></li>
              <li className="c-soc">
                <a href={links.github} {...external} aria-label="GitHub (opens in a new tab)"><Icon name="github-logo" />GitHub</a>
                <a href={links.linkedin} {...external} aria-label="LinkedIn (opens in a new tab)"><Icon name="linkedin-logo" />LinkedIn</a>
              </li>
            </ul>
          </div>
        </Section>
      </main>
      <footer className="col foot label"><span>{footer.left}</span></footer>
      <DiagramPause />
    </>
  );
}

import Image from "next/image";
import { Reveal, SectionHeading } from "./Reveal";
import { Tilt } from "./Effects";
import { ContactForm } from "./ContactForm";
import { certificates, education, experience, profile, projects, research, skills } from "@/lib/data";

const wrap = "mx-auto max-w-6xl px-6";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className={wrap}>
        <SectionHeading eyebrow="01 · About" title="Careful experiments, real problems." />
        <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
          <Reveal>
            <div className="card overflow-hidden p-2">
              <Image src="/images/mehtab.png" alt="Mehtab Singh" width={600} height={700} className="aspect-[4/5] w-full rounded-[1rem] object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>{profile.summary}</p>
            <p>
              I completed a <span className="text-white">B.Tech in Computer Science</span> with a{" "}
              <span className="text-white">Minor in AI from IIT Ropar</span>, and I&apos;m starting a full-time{" "}
              <span className="text-white">M.Tech in Data Science &amp; AI at IIIT Dharwad</span> in September 2026.
            </p>
            <p>
              At <span className="text-white">Bharti Airtel</span> I built geospatial and graph-routing pipelines for fibre
              network planning — that work grew into my study of learned A* heuristics on Indian road networks.
            </p>
            <div className="pt-2">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent2">Research interests</p>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 text-sm text-white/80">{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-24">
      <div className={wrap}>
        <SectionHeading eyebrow="03 · Experience" title="Where I've shipped." />
        <ol className="relative space-y-6 border-l border-line pl-8">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.08}>
              <li className="relative">
                <span className="absolute -left-[37px] top-6 h-3 w-3 rounded-full border-2 border-bg bg-accent" />
                <div className="card p-6 transition-colors hover:border-accent/40">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                    <span className="font-mono text-xs text-muted">{job.period}</span>
                  </div>
                  <p className="mt-1 text-accent">{job.company}</p>
                  <ul className="mt-4 space-y-2 text-muted">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3"><span className="text-accent2">▹</span>{p}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-white/70">{t}</span>
                    ))}
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Research() {
  return (
    <section id="research" className="scroll-mt-20 py-24">
      <div className={wrap}>
        <SectionHeading eyebrow="02 · Research" title="Research projects." />
        <div className="space-y-6">
          {research.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <Tilt>
              <article className="card group relative overflow-hidden p-6 transition-colors hover:border-accent/40 sm:p-8">
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${r.accent} opacity-50 transition-opacity group-hover:opacity-90`} />
                <div className="relative grid gap-8 lg:grid-cols-[1fr_220px]">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent2">{r.area}</p>
                    <h3 className="mt-3 text-xl font-semibold leading-snug text-white sm:text-2xl">{r.title}</h3>
                    <p className="mt-4 leading-relaxed text-muted">{r.summary}</p>
                    <ul className="mt-5 space-y-2 text-sm leading-relaxed text-white/80">
                      {r.findings.map((f) => (
                        <li key={f} className="flex gap-3"><span className="text-accent2">▹</span>{f}</li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {r.tags.map((t) => (
                        <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-white/70">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1">
                      {r.metrics.map((m) => (
                        <div key={m.label} className="rounded-xl border border-line bg-bg/60 p-4">
                          <dd className="text-2xl font-semibold text-white">{m.value}</dd>
                          <dt className="mt-1 text-xs text-muted">{m.label}</dt>
                        </div>
                      ))}
                    </dl>
                    <div className="flex gap-2">
                      <a href={r.code} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-white py-2 text-center text-sm font-medium text-black hover:opacity-90">Code</a>
                      <a href={r.report} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full border border-line py-2 text-center text-sm font-medium text-white hover:border-accent">Report</a>
                    </div>
                  </div>
                </div>
              </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-24">
      <div className={wrap}>
        <SectionHeading eyebrow="04 · Projects" title="More builds." />
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08} className="h-full">
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="card group flex h-full flex-col p-6 transition-all hover:-translate-y-1 hover:border-accent/40">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                  <span className="text-muted transition-colors group-hover:text-accent">↗</span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-white/70">{t}</span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 text-center">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-white">
            More on GitHub →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-24">
      <div className={wrap}>
        <SectionHeading eyebrow="05 · Skills" title="The toolkit." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={(i % 4) * 0.06}>
              <div className="card h-full p-5">
                <h3 className="text-sm font-semibold text-white">{s.group}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <span key={it} className="rounded-md border border-line px-2 py-1 text-xs text-muted">{it}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
        <div>
          <SectionHeading eyebrow="06 · Education" title="Learning." />
          <div className="space-y-4">
            {education.map((e) => (
              <Reveal key={e.degree}>
                <div className="card p-5">
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-semibold text-white">{e.degree}</h3>
                    <span className="font-mono text-xs text-muted">{e.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{e.school}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="07 · Achievements" title="Recognition." />
          <div className="space-y-4">
            {certificates.map((c) => (
              <Reveal key={c.title}>
                <div className="card flex items-center justify-between gap-4 p-5">
                  <h3 className="font-medium text-white">{c.title}</h3>
                  <span className="shrink-0 text-sm text-accent">{c.issuer}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const items = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", value: "in/mehtab-singh277", href: profile.linkedin },
    { label: "GitHub", value: "MEHTABSINGH1", href: profile.github },
  ];
  return (
    <section id="contact" className="scroll-mt-20 py-24">
      <div className={wrap}>
        <SectionHeading eyebrow="08 · Contact" title="Let's build something." />
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal className="space-y-4">
            <p className="text-lg text-muted">
              Interested in research collaboration, an internship or an AI/ML role? I usually reply within a day.
            </p>
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                target={it.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="card flex items-center justify-between p-5 transition-colors hover:border-accent/40"
              >
                <span className="text-sm text-muted">{it.label}</span>
                <span className="text-white">{it.value}</span>
              </a>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className={`${wrap} flex flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row`}>
        <p>© 2026 {profile.name}. Built with Next.js & Claude.</p>
        <a href="#top" className="hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  );
}

import { Award, GraduationCap } from 'lucide-react'
import { Reveal } from '../components/motion'
import { SectionHeading } from '../components/ui'
import { certifications, education } from '../content/portfolio'

export function Education() {
  return (
    <section id="education" className="pb-20 lg:pb-28">
      <div className="container-page">
        <SectionHeading eyebrow="Education & certifications" title="Learning" highlight="never stops." />
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <Reveal as="p" className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
              <GraduationCap size={20} className="text-brand" aria-hidden="true" /> Education
            </Reveal>
            <ul className="space-y-4">
              {education.map((e) => (
                <Reveal as="li" key={e.title} className="card p-6">
                  <h3 className="font-display text-lg font-bold">{e.title}</h3>
                  <p className="text-sm text-muted">{e.institution} · {e.period}</p>
                  <p className="mt-2 text-sm text-fg/70">{e.note}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Reveal as="p" className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
              <Award size={20} className="text-brand" aria-hidden="true" /> Certifications
            </Reveal>
            <ul className="space-y-4">
              {certifications.map((c) => (
                <Reveal as="li" key={c.title} className="card p-6">
                  <h3 className="font-display text-lg font-bold">{c.title}</h3>
                  <p className="text-sm text-muted">{c.issuer} · {c.year}</p>
                  <p className="mt-2 text-sm text-fg/70">{c.note}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

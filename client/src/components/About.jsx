import { siteConfig } from '../config/siteConfig';

export default function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="bg-slate-900 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">{about.title}</h2>
        <p className="mt-2 text-xl font-semibold text-sky-400">{about.tagline}</p>

        <div className="mt-6 space-y-4 text-slate-300">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-slate-800/60 p-6">
            <h3 className="text-xl font-semibold text-white">Our Mission</h3>
            <p className="mt-3 text-slate-300">{about.mission}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-800/60 p-6">
            <h3 className="text-xl font-semibold text-white">Our Vision</h3>
            <p className="mt-3 text-slate-300">{about.vision}</p>
          </div>
        </div>

        <h3 className="mt-12 text-2xl font-bold text-white">{about.valuesTitle}</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.map((v) => (
            <li
              key={v.title}
              className="rounded-xl border border-white/10 bg-slate-800/60 p-5"
            >
              <p className="font-semibold text-sky-400">{v.title}</p>
              <p className="mt-2 text-sm text-slate-300">{v.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 rounded-xl bg-slate-800/60 p-8 text-center">
          <h3 className="text-2xl font-bold text-white">{about.closingTitle}</h3>
          <div className="mt-4 space-y-3 text-slate-300">
            {about.closingParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 text-lg font-bold tracking-wide text-sky-400">{about.motto}</p>
        </div>
      </div>
    </section>
  );
}
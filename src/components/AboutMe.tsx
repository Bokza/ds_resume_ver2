import { aboutMeSections, howIWork } from '../data/resume';
import { SectionHeading } from './SectionHeading';

export function AboutMe() {
  return (
    <section
      id="about"
      className="bg-slate-50 px-5 py-16 dark:bg-slate-900/40 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="06" title="About Me" />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950 sm:p-8 print:p-6">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            How I Work
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {howIWork.map((item, i) => (
              <li key={item.label} className="flex gap-2.5 text-sm leading-relaxed">
                <span className="shrink-0 font-mono font-semibold text-accent-500 dark:text-accent-400">{i + 1}</span>
                <span className="text-slate-600 dark:text-slate-400">
                  <strong className="block font-semibold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </strong>
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {aboutMeSections.map((section) => (
          <div
            key={section.id}
            className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950 sm:p-8 print:p-6"
          >
            <h4 className="mb-6 text-xl font-bold text-slate-900 print:mb-4 dark:text-slate-100">
              {section.title}
            </h4>

            {section.id === 'intro' ? (
              <div className="space-y-8 print:space-y-5">
                {section.blocks.map((block) => (
                  <div key={block.label}>
                    <h5 className="mb-2 font-semibold text-slate-900 dark:text-slate-100">
                      {block.label}
                    </h5>
                    <p className="leading-relaxed text-pretty text-slate-600 dark:text-slate-400">{block.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-8 print:space-y-5">
                <div>
                  <h5 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent-600 dark:text-accent-400">
                    장점
                  </h5>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {section.strengths.map((item) => (
                      <div key={item.label}>
                        <h6 className="mb-2 font-semibold text-slate-900 dark:text-slate-100">
                          {item.label}
                        </h6>
                        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                    단점
                  </h5>
                  <div className="grid gap-6">
                    {section.weaknesses.map((item) => (
                      <div key={item.label}>
                        <h6 className="mb-2 font-semibold text-slate-900 dark:text-slate-100">
                          {item.label}
                        </h6>
                        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

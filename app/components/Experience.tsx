"use client";

import { motion } from "framer-motion";

const responsibilities = [
  "Develop and maintain enterprise web applications using .NET and Angular.",
  "Build responsive, accessible user interfaces and reusable components.",
  "Work with REST APIs, databases, and Azure-hosted application services.",
  "Collaborate with team members through analysis, implementation, testing, and deployment.",
];

const contributions = [
  "Contributing to project implementation and feature development across the application stack.",
  "Applying domain knowledge and learning to translate requirements into maintainable solutions.",
  "Supporting application quality through debugging, code improvements, and testing.",
];

const technologies = [
  ".NET",
  "Angular",
  "TypeScript",
  "C#",
  "REST APIs",
  "Azure",
  "SQL",
  "Git",
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 sm:py-28 lg:py-32 px-6 sm:px-10 lg:px-16"
    >
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: false }}
        className="mb-10"
      >
        <h1 className="text-3xl font-bold text-green-500">Experience</h1>
      </motion.div>

      <motion.article
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false }}
        className="w-full max-w-5xl rounded-2xl border border-slate-800/80 bg-slate-950/40 p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-green-500/30 bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Wipro_Primary_Logo_Color_RGB.svg"
                alt="Wipro"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-200">Wipro</h2>
              <p className="mt-1 font-mono text-sm text-green-400">Azure Data Factory Developer</p>
            </div>
          </div>
          <span className="w-fit rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 font-mono text-xs text-green-400">
            June 2026 - Present
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-slate-300">Responsibilities</h3>
            <ul className="space-y-3">
              {responsibilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-slate-300">Training & Contributions</h3>
            <div className="mb-4 rounded-lg border border-slate-800 bg-slate-900/40 p-4">
              <p className="text-sm leading-relaxed text-slate-400">
                Completed professional and domain-focused training covering enterprise application development, .NET, Angular, Azure, and modern software delivery practices.
              </p>
            </div>
            <ul className="space-y-3">
              {contributions.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-6">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
            Technologies & Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <motion.span
                key={technology}
                whileHover={{ y: -2 }}
                className="rounded-full bg-slate-900 px-3 py-1.5 text-sm text-green-400"
              >
                {technology}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.article>
    </section>
  );
};

export default Experience;

const SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "Figma",
  "PostgreSQL",
  "Docker",
];

export function Skills() {
  return (
    <section id="skills" className="bg-gray-50 px-4 py-20 dark:bg-neutral-900/40">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-4xl md:text-5xl">Skills & Tools</h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600 dark:text-gray-300">
          Technologies I use to design, build, and ship polished digital products.
        </p>
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {SKILLS.map((skill) => (
            <div
              key={skill}
              className="rounded-lg border bg-white px-4 py-3 text-center text-sm dark:border-neutral-700 dark:bg-neutral-800"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

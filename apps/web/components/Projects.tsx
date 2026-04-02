import { ArrowUpRight } from "lucide-react";
import { ImageWithFallback } from "./Main/ImageWithFallback";

const PROJECTS = [
  {
    title: "E-commerce Platform",
    description: "Modern storefront with product discovery, cart, and payments.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1080&q=80",
  },
  {
    title: "SaaS Dashboard",
    description: "Analytics dashboard focused on clarity, speed, and accessibility.",
    image:
      "https://images.unsplash.com/photo-1551281044-8f2f7a51a77b?auto=format&fit=crop&w=1080&q=80",
  },
  {
    title: "Brand Website",
    description: "Marketing site with strong visual storytelling and conversion flow.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1080&q=80",
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-4xl md:text-5xl">Featured Projects</h2>
        <p className="mx-auto mb-14 max-w-2xl text-center text-gray-600 dark:text-gray-300">
          Selected work blending product thinking, elegant UI, and robust engineering.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-2xl border bg-white dark:border-neutral-700 dark:bg-neutral-900"
            >
              <div className="aspect-video overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-xl">{project.title}</h3>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">{project.description}</p>
                <a href="#" className="inline-flex items-center gap-1 text-sm text-gray-900 hover:underline dark:text-gray-100">
                  View Case Study <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

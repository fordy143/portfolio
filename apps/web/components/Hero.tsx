import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@workspace/ui/components/button";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <div className="mx-auto mb-6 h-40 w-40 overflow-hidden rounded-full ring-4 ring-white shadow-lg md:h-48 md:w-48 dark:ring-neutral-700">
            <img src="/profile.png" alt="Hengert Ford" className="h-full w-full object-cover" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Hi, I'm Hengert Ford
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto dark:text-gray-300">
          Full Stack Developer & Creative Designer
        </p>

        <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto dark:text-gray-400">
          Aspiring developer constantly chasing the cutting edge. I combine sharp analytical thinking with
          strategic insight to turn ideas into well-crafted digital experiences.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <a href="#projects">
            <Button size="lg" className="gap-2">
            View My Work <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
          <a href="#contact">
            <Button size="lg" variant="outline" className="gap-2">
              <Mail className="w-4 h-4" />
              Get In Touch
            </Button>
          </a>
        </div>

        <div className="flex gap-4 justify-center mt-12">
          <a
            href="https://github.com/fordy143"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors dark:bg-neutral-800 dark:hover:bg-neutral-700"
            aria-label="GitHub"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 fill-current text-gray-900 dark:text-white"
            >
              <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.38 0.6 0.12 0.82-0.26 0.82-0.58 0-0.28-0.01-1.03-0.02-2.02-3.34 0.73-4.04-1.61-4.04-1.61-0.55-1.38-1.33-1.75-1.33-1.75-1.09-0.74 0.08-0.73 0.08-0.73 1.2 0.08 1.83 1.23 1.83 1.23 1.07 1.83 2.81 1.3 3.5 1 0.11-0.78 0.42-1.3 0.76-1.6-2.67-0.3-5.47-1.33-5.47-5.92 0-1.31 0.47-2.38 1.24-3.22-0.12-0.3-0.54-1.53 0.12-3.18 0 0 1.01-0.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23 0.66 1.65 0.24 2.88 0.12 3.18 0.77 0.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.61-5.49 5.91 0.43 0.38 0.81 1.1 0.81 2.22 0 1.6-0.01 2.88-0.01 3.27 0 0.32 0.22 0.71 0.83 0.58A12 12 0 0 0 24 12.5C24 5.87 18.63 0.5 12 0.5z" />
            </svg>
          </a>
          <a
            href="https://v2.onlinejobs.ph/jobseekers/info/3871129"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors dark:bg-neutral-900 dark:hover:bg-neutral-800"
            aria-label="OnlineJobs PH"
          >
            <img
              src="/onlinejobs-ph.png"
              alt="Online Jobs PH"
              className="h-6 w-6 object-contain"
            />
          </a>
          <a
            href="mailto:hengertk@gmail.com"
            className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors dark:bg-neutral-800 dark:hover:bg-neutral-700"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

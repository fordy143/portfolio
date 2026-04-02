import { ImageWithFallback } from "./Main/ImageWithFallback";

export function About() {
  return (
    <section id="about" className="bg-gray-50 px-4 py-20 dark:bg-neutral-900/40">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-16">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1666723043169-22e29545675c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc3NDk3MDcyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-3xl">Passionate About Shaping Ideas into Reality</h3>
            <p className="mb-4 text-gray-600 dark:text-gray-300">
              I'm a programming student constantly pushing myself to keep up with the latest technologies and
              industry trends. 
              I believe that learning never stops and that mindset drives everything I build.
            </p>
            <p className="mb-4 text-gray-600 dark:text-gray-300">
              What sets me apart is how I approach problems analytically, strategically, and with intention.
              I don't just write code; I think through the why before the how, making sure every 
              decision leads to something meaningful.
            </p>
            <p className="mb-6 text-gray-600 dark:text-gray-300">
              When I'm not coding, you'll find me reading about the latest tech trends, breaking down 
              how systems work under the hood, or sketching out ideas for my next project. 
              I'm a student today — but I'm building the foundation for something much bigger.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-white p-4 dark:bg-neutral-800">
                <div className="mb-2 text-3xl">100%</div>
                <div className="text-gray-600 dark:text-gray-300">Passion Driven</div>
              </div>
              <div className="rounded-lg bg-white p-4 dark:bg-neutral-800">
                <div className="mb-2 text-3xl">Always</div>
                <div className="text-gray-600 dark:text-gray-300">Learning</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

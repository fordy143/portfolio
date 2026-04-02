import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@workspace/ui/components/button";

export function Contact() {
  return (
    <section id="contact" className="px-4 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-4xl md:text-5xl">Let&apos;s Work Together</h2>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Have a project in mind? I&apos;d love to hear about it and help bring it to life.
          </p>
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> hengertk@gmail.com.com
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> +63 9512809879
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Remote / Worldwide
            </p>
          </div>
        </div>
        <form className="space-y-4 rounded-2xl border bg-white p-6 dark:border-neutral-700 dark:bg-neutral-900">
          <input
            type="text"
            placeholder="Your name"
            className="w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-800"
          />
          <input
            type="email"
            placeholder="Your email"
            className="w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-800"
          />
          <textarea
            placeholder="Tell me about your project"
            rows={5}
            className="w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-800"
          />
          <Button className="w-full">Send Message</Button>
        </form>
      </div>
    </section>
  );
}

import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_EMAIL } from "@/lib/contact";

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
              <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> +63 9512809879
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Remote / Worldwide
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

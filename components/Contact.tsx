import { Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/profile";
import ContactForm from "./ContactForm";
import Reveal from "./motion/Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <Section id="contact" className="border-b-0">
      <Reveal className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading label="Contact" title="Hiring?" accent="Let's talk." />
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Tell me about the role or the product you&apos;re building. A few lines
            is plenty to start.
          </p>
          <ul className="mt-8 space-y-1">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center gap-3 transition-colors hover:text-primary"
              >
                <Mail aria-hidden="true" className="size-5 text-primary" />
                {profile.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3 text-muted-foreground">
              <MapPin aria-hidden="true" className="size-5 text-primary" />
              {profile.city}
            </li>
          </ul>
        </div>
        <ContactForm />
      </Reveal>
    </Section>
  );
}

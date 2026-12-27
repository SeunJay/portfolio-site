import { experience } from "@/lib/experience";
import Reveal from "./motion/Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

/** "2023-03" becomes "Mar 2023" */
function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(Date.UTC(year, month - 1));
}

export default function Experience() {
  if (experience.length === 0) return null;

  return (
    <Section id="experience">
      <Reveal>
        <SectionHeading label="Experience" title="Where I've" accent="worked." />
      </Reveal>

      <ol className="mt-14 lg:mt-20">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="border-t">
            <Reveal className="grid gap-5 py-10 lg:grid-cols-12 lg:gap-14">
              <p className="font-mono text-sm text-muted-foreground lg:col-span-3 lg:pt-2">
                <time dateTime={job.start}>{formatMonth(job.start)}</time> to{" "}
                {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : "Present"}
              </p>
              <div className="lg:col-span-9">
                <h3 className="text-2xl font-bold tracking-tight">{job.title}</h3>
                <p className="mt-1 text-lg text-primary">{job.company}</p>
                <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                  {job.wins.map((win) => (
                    <li key={win}>{win}</li>
                  ))}
                </ul>
                {job.technologies && (
                  <p className="mt-5 font-mono text-xs leading-relaxed text-muted-foreground">
                    {job.technologies.join(", ")}
                  </p>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

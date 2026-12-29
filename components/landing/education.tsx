import { education } from "@/config/education";

export function Education() {
  return (
    <section
      aria-labelledby="education-heading"
      className="border-t border-dashed pt-6"
    >
      <h2 id="education-heading" className="section-heading">
        Education
      </h2>
      <article className="flex flex-col gap-4 px-6 py-4">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-foreground">
              {education.institution}
            </p>
            <p className="mt-0.5 text-sm text-foreground">{education.degree}</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
              <span>{education.duration}</span>
              <span aria-hidden="true">·</span>
              <span>{education.location}</span>
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-medium text-foreground">
            Relevant coursework
          </h3>
          <ul className="flex flex-wrap gap-2" aria-label="Relevant coursework">
            {education.coursework.map((course) => (
              <li
                key={course}
                className="inline-flex items-center rounded-lg border border-dashed px-3 py-1 text-sm text-muted-foreground"
              >
                {course}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}

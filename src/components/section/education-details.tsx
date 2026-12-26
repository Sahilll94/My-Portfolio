type EducationDetailsProps = {
  specialization: string;
  campus: string;
  cgpa: string;
  aggregate: string;
  overview: string;
  coursework: readonly string[];
  academicHighlights: readonly string[];
};

export default function EducationDetails({
  specialization,
  campus,
  cgpa,
  aggregate,
  overview,
  coursework,
  academicHighlights,
}: EducationDetailsProps) {
  return (
    <div className="space-y-4 pt-1">
      <div className="space-y-1 text-muted-foreground">
        <p>
          Specialization in {specialization} <span aria-hidden>·</span> {campus}
        </p>
        <p className="font-medium text-foreground">
          CGPA: {cgpa} <span className="px-1 text-muted-foreground">|</span> Aggregate: {aggregate}
        </p>
      </div>

      <p className="text-muted-foreground">{overview}</p>

      <div className="space-y-2 border-t border-border/70 pt-3">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Relevant coursework
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {coursework.map((course) => (
            <span
              key={course}
              className="rounded-md border border-border bg-muted/30 px-2 py-1 text-xs text-foreground"
            >
              {course}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-2 border-t border-border/70 pt-3">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Academic highlights
        </h3>
        <ul className="space-y-1 text-muted-foreground">
          {academicHighlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span aria-hidden className="text-foreground">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

import type { ReactNode } from "react";

type SectionProps = { children: ReactNode; id?: string; tone?: "plain" | "tint"; labelledBy: string };

/** A band of the page. plain is white, tint is the pale grey. */
export function Section({ children, id, tone = "plain", labelledBy }: SectionProps) {
  return (
    <section id={id} className={`section section-${tone}`} aria-labelledby={labelledBy}>
      <div className="container">{children}</div>
    </section>
  );
}

/** Heading and a sentence or two on the left, the substance on the right. */
export function Split({ id, title, intro, children }: { id: string; title: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="split">
      <div className="split-head">
        <h2 id={id} className="h-section">
          {title}
        </h2>
        {intro ? <div className="split-intro">{intro}</div> : null}
      </div>
      <div className="split-body">{children}</div>
    </div>
  );
}

/** A heading over content that needs the full width, such as a wide table. */
export function SectionHead({ id, title, children }: { id: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="section-head">
      <h2 id={id} className="h-section h-wide">
        {title}
      </h2>
      {children ? <p className="lead">{children}</p> : null}
    </div>
  );
}

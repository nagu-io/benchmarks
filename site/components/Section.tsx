import type { ReactNode } from "react";

type SectionProps = { children: ReactNode; id?: string; labelledBy: string };

/** A part of the page. Every part sits in the same column, told apart by the space around it. */
export function Section({ children, id, labelledBy }: SectionProps) {
  return (
    <section id={id} className="section" aria-labelledby={labelledBy}>
      <div className="container">{children}</div>
    </section>
  );
}

/** A heading, a grey sentence or two under it, then the substance. */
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
      <h2 id={id} className="h-section">
        {title}
      </h2>
      {children ? <p className="lead">{children}</p> : null}
    </div>
  );
}

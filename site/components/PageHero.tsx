import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  title: string;
  lead: ReactNode;
  parent?: { href: string; label: string };
  actions?: ReactNode;
  facts?: readonly { name: string; value: ReactNode }[];
};

/** The header every page opens with: what it is about, what to do next, and the facts looked for first. */
export function PageHero({ title, lead, parent, actions, facts }: Props) {
  return (
    <section className="section section-hero on-ink" aria-labelledby="title">
      <div className="container">
        <div className={facts ? "hero-grid" : "hero-grid hero-grid-one"}>
          <div>
            {parent ? (
              <p className="crumb">
                <Link href={parent.href}>{parent.label}</Link>
              </p>
            ) : null}
            <h1 id="title" className="page-title">
              {title}
            </h1>
            <p className="lead">{lead}</p>
            {actions ? <div className="hero-actions">{actions}</div> : null}
          </div>
          {facts ? (
            <div className="key-facts">
              <h2 className="key-facts-title">At a glance</h2>
              <dl>
                {facts.map((f) => (
                  <div key={f.name}>
                    <dt>{f.name}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

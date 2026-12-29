import { benchmarks } from "@/lib/data";
import { Blocks } from "@/components/Markdown";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { pageMeta, repoPath } from "@/lib/site";

export const metadata = pageMeta({
  title: "Methodology",
  description:
    "The benchmark charter in full: metric definitions with formula, numerator, denominator and exclusions, the tier schemes, the neutrality rules, the data ethics, the versioning and the limitations.",
  path: "/methodology",
});

export default function Page() {
  const { charter, clauses } = benchmarks;
  // How the file is split up in the repository, and a status the last section states in full.
  const sections = charter.sections.filter((s) => !["the-charter-in-parts", "status"].includes(s.id));
  return (
    <>
      <PageHero
        title="Methodology"
        lead="The charter every suite follows, in full. Where a dataset, a results table or a report disagrees with it, the charter wins until it is changed here and its version is raised."
        actions={
          <a href={repoPath(clauses.path)} className="btn btn-signal">
            Contract clauses for every metric
          </a>
        }
        facts={[
          { name: "Version", value: charter.version ?? "not set" },
          { name: "Written", value: charter.written ?? "not set" },
          { name: "Covers", value: "All four suites" },
          { name: "Examples in section 3", value: "Invented figures that show a formula, not results" },
        ]}
      />

      <Section labelledBy="charter">
        <h2 className="sr-only" id="charter">
          The charter
        </h2>
        <div className="article-grid">
          <aside className="article-side" aria-label="Contents">
            <nav aria-label="Sections of the charter">
              <ol>
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="doc">
            {sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                <Blocks blocks={s.blocks} tableLabel={s.title} />
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

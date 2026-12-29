import Link from "next/link";
import { benchmarks } from "@/lib/data";
import { Blocks } from "@/components/Markdown";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHead, Split } from "@/components/Section";
import { TableWrap } from "@/components/TableWrap";
import { pageMeta, repoPath } from "@/lib/site";

export const metadata = pageMeta({
  title: "Run it yourself",
  description:
    "Install the harness, point it at your own folder of documents, and score any model, document service or pipeline through the same scorer that produces the tables here.",
  path: "/run-it-yourself",
});

export default function Page() {
  const { harness, suites } = benchmarks;

  return (
    <>
      <PageHero
        title="Run it on your own data"
        lead="Point the harness at a folder of your own documents, with your own labels. It scores any model, document service or pipeline with the prompts and the scorer used here."
        actions={
          <>
            <a href="#quickstart" className="btn btn-signal">
              Go to the quickstart
            </a>
            <a href={repoPath("harness")} className="btn btn-line">
              Harness on GitHub
            </a>
          </>
        }
        facts={[
          { name: "Package", value: `bench-harness ${harness.version ?? "not set"}, Python` },
          { name: "Licence", value: "MIT" },
          { name: "Keys", value: "Read from your environment, never stored" },
          { name: "Scores", value: "Models, document services and pipelines" },
        ]}
      />

      <Section labelledBy="why">
        <Split id="why" title="Why your own data matters">
          <div className="prose">
            <p>
              Our datasets are synthetic. The formats, the tier mix, the languages and the error patterns are ours, and yours will
              differ, sometimes by more than the gap between two systems in a table. A run on your material is the only one that
              describes your material.
            </p>
            <p>Costs use public list prices on a stated date, so set a spend cap before a run.</p>
          </div>
        </Split>
      </Section>

      <Section tone="tint" labelledBy="adapters">
        <SectionHead id="adapters" title="What it can score">
          Our own pipeline goes through the same interface as everyone else&apos;s.
        </SectionHead>
        <TableWrap label="Systems the harness can score">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Adapter</th>
                <th scope="col">Provider</th>
                <th scope="col">Kind</th>
                <th scope="col">Environment variables it reads</th>
              </tr>
            </thead>
            <tbody>
              {harness.models.map((m) => {
                const envVars = (m as { env_vars?: string[] }).env_vars ?? [];
                return (
                  <tr key={m.name}>
                    <th scope="row">{m.name}</th>
                    <td>{m.provider ?? "not stated"}</td>
                    <td>{(m.kind ?? "").replace(/_/g, " ")}</td>
                    <td className={envVars.length ? undefined : "not-run"}>{envVars.length ? envVars.join(", ") : "none"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <Section labelledBy="quickstart">
        <Split
          id="quickstart"
          title="Quickstart"
          intro={
            <>
              <p>The harness&apos;s own readme, in full. Each suite&apos;s commands are on its page:</p>
              <ul className="plain-list">
                {suites.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${s.slug}#reproduce`}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </>
          }
        >
          <div className="doc">
            <Blocks blocks={harness.readme ?? []} tableLabel="Harness readme" />
          </div>
        </Split>
      </Section>
    </>
  );
}

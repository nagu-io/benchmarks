import Link from "next/link";
import { benchmarks, charterSection } from "@/lib/data";
import { Blocks } from "@/components/Markdown";
import { PageHero } from "@/components/PageHero";
import { Section, Split } from "@/components/Section";
import { TableWrap } from "@/components/TableWrap";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Changelog",
  description: "What has changed in the datasets, the harness and the charter, at which version, and what has not been published yet.",
  path: "/changelog",
});

export default function Page() {
  const { charter, suites, harness, clauses } = benchmarks;
  const versions: { name: string; version: string | null | undefined }[] = [
    { name: "Charter and methodology", version: charter.version },
    { name: "Contract clauses", version: clauses.version },
    { name: "Harness, bench-harness", version: harness.version },
    ...suites.filter((s) => s.dataset.present).map((s) => ({ name: `Dataset: ${s.name}`, version: s.dataset.version })),
  ];

  return (
    <>
      <PageHero
        title="Changelog"
        lead="What changed, and at which version. A superseded table stays published with a link to the one that replaced it, so an old number can always be found."
        facts={[
          { name: "Releases", value: "None yet" },
          { name: "Planned cadence", value: "Quarterly" },
          { name: "Between releases", value: "Corrections, each with its own entry" },
        ]}
      />

      <Section labelledBy="versions-now">
        <Split
          id="versions-now"
          title="Versions in force"
          intro={
            <p>
              Everything is at its first version. The first release follows the first{" "}
              <Link href="/methodology#10-current-status">published run</Link>.
            </p>
          }
        >
          <TableWrap label="Versions in force">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Component</th>
                  <th scope="col">Version</th>
                  <th scope="col">Changes since</th>
                </tr>
              </thead>
              <tbody>
                {versions.map((v) => (
                  <tr key={v.name}>
                    <th scope="row">{v.name}</th>
                    <td>{v.version ?? "not set"}</td>
                    <td className="not-run">None, first version</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        </Split>
      </Section>

      <Section tone="tint" labelledBy="rules">
        <Split
          id="rules"
          title="What counts as a version change"
          intro={<p>From the charter, section 7. A corrected answer in a dataset is always a major version, because it changes scores.</p>}
        >
          <div className="doc doc-wide">
            <Blocks blocks={charterSection("7")?.blocks ?? []} tableLabel="Versioning" />
          </div>
        </Split>
      </Section>
    </>
  );
}

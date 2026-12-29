import Link from "next/link";
import { benchmarks, suite as getSuite, type Suite } from "@/lib/data";
import { Day60Rubric } from "@/components/Day60Rubric";
import { Definitions } from "@/components/Definitions";
import { Leaderboard } from "@/components/Leaderboard";
import { Blocks } from "@/components/Markdown";
import { PageHero } from "@/components/PageHero";
import { PageNav } from "@/components/PageNav";
import { PromptHashes, Provenance } from "@/components/Provenance";
import { ReferencePolicy } from "@/components/ReferencePolicy";
import { Reproduce } from "@/components/Reproduce";
import { Section, SectionHead, Split } from "@/components/Section";
import { StatusNote } from "@/components/StatusNote";
import { TableWrap } from "@/components/TableWrap";
import { repoPath } from "@/lib/site";

const many = (n: number | null | undefined) => n?.toLocaleString("en-GB");

export function SuitePage({ slug }: { slug: string }) {
  const s: Suite = getSuite(slug);
  const { charter, clauses } = benchmarks;
  const { dataset, results } = s;
  const cross = dataset.cross;
  const isDay60 = slug === "day-60";
  const unitNoun = dataset.unitPlural ?? "items";
  const noLanguage =
    cross && cross.languages.length === 1 && cross.languages[0]?.key === "not-applicable"
      ? "A work item is a record, so this suite has no language dimension."
      : !cross
        ? "The tier describes the exercise, so this suite has no language dimension."
        : undefined;

  const parts = [
    { id: "leaderboard", label: isDay60 ? "Scores" : "Leaderboard" },
    ...(results.reference ? [{ id: "reference", label: "Reference policy" }] : []),
    ...(results.rubric?.length ? [{ id: "rubric", label: "The rubric" }] : []),
    { id: "definitions", label: "Definitions" },
    ...(s.tier ? [{ id: "tiers", label: "Tiers" }] : []),
    { id: "dataset", label: "The data" },
    { id: "reproduce", label: "Reproduce" },
    { id: "versions", label: "Versions" },
  ];
  // Bands alternate, whichever of them this suite has.
  const tone = (id: string) => (parts.findIndex((p) => p.id === id) % 2 ? "tint" : "plain");

  const composition: { key: string; label: string; count: number | null | undefined }[] = [
    ...(dataset.splits ?? []).map((x) => ({ key: `split-${x.key}`, label: `Split: ${x.key.replace(/_/g, " ")}`, count: x.count })),
    ...(dataset.types ?? []).map((x) => ({ key: `type-${x.key}`, label: x.key.replace(/_/g, " "), count: x.count })),
    ...(cross?.tiers ?? []).map((x) => ({ key: `tier-${x.key}`, label: `Tier ${x.key}`, count: x.count })),
    ...(cross?.languages ?? [])
      .filter((x) => x.key !== "not-applicable")
      .map((x) => ({ key: `lang-${x.key}`, label: x.label, count: x.count })),
    ...(dataset.audio ? [{ key: "audio", label: "Contacts with rendered audio", count: dataset.audio }] : []),
  ];

  return (
    <>
      <PageHero
        title={s.name}
        lead={`${s.measures}.`}
        parent={{ href: "/#suites", label: "The four suites" }}
        actions={
          <>
            <a href="#reproduce" className="btn btn-signal">
              {isDay60 ? "How to run it" : "Run this suite"}
            </a>
            <a href="#definitions" className="btn btn-line">
              Metric definitions
            </a>
          </>
        }
        facts={[
          { name: "Unit scored", value: s.unit },
          { name: "Headline metric", value: s.headline },
          { name: "Data", value: dataset.present ? `${many(cross?.total) ?? ""} labelled ${unitNoun}, synthetic` : "A rubric and scripted exercises" },
          { name: "Scored so far", value: isDay60 ? "No deployment yet" : "No system yet" },
        ]}
      />
      <PageNav items={parts} />

      <Section labelledBy="leaderboard">
        <SectionHead id="leaderboard" title={isDay60 ? "Scores" : "Leaderboard"}>
          {isDay60
            ? "Deployments exercised against the published rubric, scored 0 to 100."
            : "Every system is scored by the same harness, from the same commit, on the same data."}
        </SectionHead>
        <StatusNote exercise={isDay60} />
        <Leaderboard
          caption={isDay60 ? `${s.name} scores` : `${s.name} leaderboard`}
          columns={results.columns}
          rows={results.rows}
          unitPlural={unitNoun}
          tiers={cross?.tiers ?? []}
          languages={noLanguage ? [] : (cross?.languages ?? [])}
          cells={cross?.cells ?? {}}
          total={cross?.total ?? null}
          noLanguageDimension={noLanguage}
          noLabelledSet={isDay60 ? "A Day-60 score compares only with another score run at the same tier." : undefined}
          emptyMessage={isDay60 ? "No deployment has been exercised yet." : undefined}
        />
      </Section>

      {results.reference ? (
        <Section tone={tone("reference")} labelledBy="reference">
          <SectionHead id="reference" title="The dataset's own reference policy">
            The dataset ships with a synthetic decision policy, so you can see how the costs behave before any system is scored.
          </SectionHead>
          <ReferencePolicy reference={results.reference} />
        </Section>
      ) : null}

      {results.rubric?.length ? (
        <Section tone={tone("rubric")} labelledBy="rubric">
          <SectionHead id="rubric" title="The rubric">
            One hundred points, scored on a live deployment sixty days after go-live.
          </SectionHead>
          <Day60Rubric results={results} />
        </Section>
      ) : null}

      <Section tone={tone("definitions")} labelledBy="definitions">
        <SectionHead id="definitions" title="Metric definitions">
          Each metric states its formula, its numerator, its denominator and what it leaves out. Each has{" "}
          <a href={repoPath(clauses.path)}>clause language</a> for a statement of work, where [X] is a value the parties agree.
        </SectionHead>
        <Definitions metrics={s.metrics} />
      </Section>

      {s.tier ? (
        <Section tone={tone("tiers")} labelledBy="tiers">
          <SectionHead id="tiers" title="Difficulty tiers">
            A tier is set when the item is made. It never changes because a system found the item hard.
          </SectionHead>
          <div className="doc doc-wide">
            <Blocks blocks={s.tier.blocks} tableLabel={`${s.name} tiers`} />
          </div>
        </Section>
      ) : null}

      <Section tone={tone("dataset")} labelledBy="dataset">
        <Split
          id="dataset"
          title="The data"
          intro={
            dataset.present ? (
              <>
                <p>
                  {many(cross?.total)} {unitNoun}, version {dataset.version ?? "not set"}, generated from seed{" "}
                  {String(dataset.seed ?? "not set")}. Every item is synthetic: no real document, transcript or partner record
                  enters a public set.
                </p>
                {dataset.sampleCount ? (
                  <p>
                    <a href={repoPath(dataset.samplePath ?? dataset.path ?? "")} className="more">
                      {dataset.sampleCount === cross?.total ? "Get the whole set" : `Get the ${many(dataset.sampleCount)}-item sample`}
                    </a>
                  </p>
                ) : null}
              </>
            ) : undefined
          }
        >
          {dataset.present ? (
            <>
              <TableWrap label={`${s.name} dataset composition`}>
                <table className="table table-dense">
                  <thead>
                    <tr>
                      <th scope="col">Composition</th>
                      <th scope="col" className="numeric">
                        {unitNoun.charAt(0).toUpperCase() + unitNoun.slice(1)}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {composition.map((c) => (
                      <tr key={c.key}>
                        <th scope="row">{c.label}</th>
                        <td className="numeric">{many(c.count) ?? "not stated"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TableWrap>
              {dataset.privateCount ? (
                <p className="filter-note">
                  A further {many(dataset.privateCount)} {unitNoun} are held privately, to detect tuning against the public set.
                </p>
              ) : null}
            </>
          ) : (
            <p className="body">
              This suite has no dataset. It is a rubric and a set of scripted exercises, run against a live deployment sixty days
              after go-live, ours or anyone else&apos;s.
            </p>
          )}
        </Split>
      </Section>

      <Section tone={tone("reproduce")} labelledBy="reproduce">
        <Split
          id="reproduce"
          title={isDay60 ? "How to run it" : "Reproduce"}
          intro={
            <>
              <p>
                {isDay60
                  ? "A person runs the exercises and scores them against the rubric. These documents hold the procedure."
                  : "The commands rebuild the dataset from its seed and run the harness against it."}
              </p>
              <p>
                <Link href="/run-it-yourself" className="more">
                  Run it on your own data
                </Link>
              </p>
            </>
          }
        >
          <Reproduce suite={s} />
        </Split>
      </Section>

      <Section tone={tone("versions")} labelledBy="versions">
        <Split
          id="versions"
          title="Versions and hashes"
          intro={
            <>
              <p>
                What a figure needs beside it before anyone can check it. No table mixes versions, and a superseded table stays
                published with a link to its replacement.
              </p>
              <p>
                <Link href="/disputes" className="more">
                  Dispute a figure
                </Link>
              </p>
            </>
          }
        >
          <div className="stack-4">
            <Provenance suite={s} />
            <PromptHashes hashes={results.promptHashes} />
          </div>
        </Split>
        <p className="note charter-line">
          Charter {charter.version ?? "not set"}. <Link href="/changelog">Changelog</Link>
        </p>
      </Section>
    </>
  );
}

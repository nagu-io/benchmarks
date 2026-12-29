import Link from "next/link";
import { benchmarks } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHead, Split } from "@/components/Section";
import { Chain, Icon, type IconName } from "@/components/graphics";
import { StatusNote } from "@/components/StatusNote";
import { TableWrap } from "@/components/TableWrap";
import { LAB_NAME, pageMeta, REPO_URL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Benchmarks",
  description:
    "Four benchmark suites for document, voice, back-office and AI-operations systems, with every definition written so a BPO can put it in a contract.",
  path: "/",
});

const ICON: Record<string, IconName> = { "messy-scan": "document", "honest-containment": "voice", "exception-economics": "office", "day-60": "time" };

/** The rules in one line each. The charter holds them in full, and its section numbers are the anchors. */
const RULES: { name: string; text: string }[] = [
  { name: "One prompt for everyone", text: "Every prompt is published in full, and the same one goes to every system. No tuning for one vendor." },
  { name: "Three runs, not one", text: "A figure is the mean of three runs at the same settings, with its spread beside it." },
  { name: "Rebuilt from a commit", text: "A figure that cannot be reproduced from the published versions is withdrawn, not defended." },
  { name: "Our own system, same table", text: "Same harness, same prompts, same data, and it sits wherever the sort puts it." },
  { name: "No sponsorship", text: "No paid placement and no result agreed in advance." },
  { name: "Anyone may dispute a figure", text: "The outcome is published whichever way it goes." },
];

export default function Page() {
  const { suites } = benchmarks;
  const count = (n: number | null | undefined) => (n ? n.toLocaleString("en-GB") : "not applicable");

  return (
    <>
      <PageHero
        title="Four benchmark suites"
        lead="They measure the distance between the number in a vendor deck and the number a process produces in production, in definitions a BPO can put in a contract."
        actions={
          <>
            <a href="#suites" className="btn btn-ink">
              See the suites
            </a>
            <a href={REPO_URL} className="btn btn-line">
              Data and code on GitHub
            </a>
          </>
        }
        facts={[
          { name: "Work covered", value: "Documents, voice, back office, operations" },
          { name: "Data", value: "Synthetic, rebuilt from a seed" },
          { name: "Licence", value: "Data CC BY 4.0, code MIT" },
          { name: "Systems scored", value: "None yet, ours included" },
        ]}
      />

      <Section id="suites" labelledBy="suites-title">
        <SectionHead id="suites-title" title="The four suites">
          One suite per line of work. Each scores a different unit, and the unit decides what every percentage is a share of.
        </SectionHead>
        <div className="card-grid">
          {suites.map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} className="card">
              <Icon name={ICON[s.slug] ?? "data"} />
              <h3 className="h-title">{s.name}</h3>
              <p className="body">{s.measures}.</p>
              <dl className="facts">
                <div>
                  <dt>Work</dt>
                  <dd>{s.line}</dd>
                </div>
                <div>
                  <dt>Unit scored</dt>
                  <dd>{s.unit}</dd>
                </div>
                <div>
                  <dt>Headline metric</dt>
                  <dd>{s.headline}</dd>
                </div>
              </dl>
            </Link>
          ))}
        </div>
      </Section>

      <Section labelledBy="what-exists">
        <SectionHead id="what-exists" title="What you can use today">
          Three labelled datasets and one rubric, each with its scorer. Every count is read from the published files when this
          page is built.
        </SectionHead>
        <TableWrap label="What exists per suite">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Suite</th>
                <th scope="col">Dataset</th>
                <th scope="col" className="numeric">
                  Labelled items
                </th>
                <th scope="col" className="numeric">
                  Published sample
                </th>
                <th scope="col" className="numeric">
                  Held privately
                </th>
                <th scope="col" className="numeric">
                  Systems scored
                </th>
              </tr>
            </thead>
            <tbody>
              {suites.map((s) => (
                <tr key={s.slug}>
                  <th scope="row">
                    <Link href={`/${s.slug}`}>{s.name}</Link>
                  </th>
                  <td>{s.dataset.present ? `v${s.dataset.version}, seed ${s.dataset.seed}` : "A rubric, run on a live deployment"}</td>
                  <td className="numeric">{count(s.dataset.cross?.total)}</td>
                  <td className="numeric">{count(s.dataset.sampleCount)}</td>
                  <td className="numeric">{count(s.dataset.privateCount)}</td>
                  <td className="numeric">0</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
        <StatusNote />
      </Section>

      <Section labelledBy="figure">
        <Split
          id="figure"
          title="How a figure gets on a table"
          intro={<p>Each stage is published, so anyone can repeat it and dispute the result.</p>}
        >
          <Chain
            links={[
              { name: "Data", does: "Generated from a seed, with its labels", icon: "data" },
              { name: "Harness", does: "The same prompts go to every system", icon: "environment" },
              { name: "Three runs", does: "At the same settings, never one", icon: "operations" },
              { name: "Scorer", does: "Mean, spread and denominator, on one row", icon: "evaluation" },
            ]}
            note="No system has been through it yet, ours included."
          />
        </Split>
      </Section>

      <Section labelledBy="rules">
        <Split
          id="rules"
          title="The rules every suite runs under"
          intro={
            <>
              <p>
                {LAB_NAME} sells systems in all four categories, so we are not a neutral party. These rules are how you can hold
                us to a fair table.
              </p>
              <p>
                <Link href="/methodology#5-neutrality-rules" className="more">
                  The rules in full
                </Link>
              </p>
            </>
          }
        >
          <dl className="def-list">
            {RULES.map((r) => (
              <div key={r.name}>
                <dt>{r.name}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
        </Split>
      </Section>
    </>
  );
}

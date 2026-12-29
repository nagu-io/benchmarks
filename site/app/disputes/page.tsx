import { charterSection } from "@/lib/data";
import { Blocks } from "@/components/Markdown";
import { PageHero } from "@/components/PageHero";
import { Section, Split } from "@/components/Section";
import { ISSUES_URL, LAB_NAME, pageMeta } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Disputes",
  description: "How to dispute any figure published here, what happens next, and the log of every dispute raised, upheld or not.",
  path: "/disputes",
});

export default function Page() {
  const steps = (charterSection("8")?.blocks ?? []).filter((b) => b.t === "table" && b.head[0] === "Step");

  return (
    <>
      <PageHero
        title="Disputes"
        lead="Anyone may dispute any figure. The process is public, and its outcomes are published whichever way they go."
        actions={
          <a href={ISSUES_URL} className="btn btn-signal">
            Raise a dispute on GitHub
          </a>
        }
        facts={[
          { name: "Name", value: "The table, the row and the versions" },
          { name: "Say", value: "A defect, or a definition you disagree with" },
          { name: "Appeal", value: "One per dispute" },
          { name: "Raised so far", value: "None" },
        ]}
      />

      <Section labelledBy="process">
        <Split
          id="process"
          title="What happens to a dispute"
          intro={
            <p>
              A dispute never holds up the rest of a release. The row is marked under dispute, with a link to its entry, and
              nothing ever leaves the log.
            </p>
          }
        >
          <div className="doc doc-wide">
            <Blocks blocks={steps} tableLabel="Disputes process" />
          </div>
        </Split>
      </Section>

      <Section tone="tint" labelledBy="log">
        <Split id="log" title="The log" intro={<p>Every dispute raised, with its status and its outcome.</p>}>
          <p className="empty">No dispute has been raised. No results table has been published yet, so there is no figure to dispute.</p>
        </Split>
      </Section>

      <Section labelledBy="conflict">
        <Split id="conflict" title="Our interest in the outcome">
          <div className="prose">
            <p>
              {LAB_NAME} sells systems in all four categories these suites measure, so we are not a neutral party. The{" "}
              <Link href="/methodology#5-neutrality-rules">neutrality rules</Link> are the discipline we accept in return for
              publishing, and this page is how to hold us to them.
            </p>
            <p>
              A dispute about our own row runs through the same steps and is marked as a self-dispute, so a reader can count how
              many there have been and how they went.
            </p>
          </div>
        </Split>
      </Section>
    </>
  );
}

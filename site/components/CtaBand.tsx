import Link from "next/link";
import { MAIN_SITE_URL } from "@/lib/site";

/** The last thing on a page: the two next steps a reader can take. */
export function CtaBand() {
  return (
    <section className="cta" aria-label="Next steps">
      <div className="container">
        <div className="cta-box on-ink">
          <div>
            <p className="heading cta-title">Score a system on your own documents.</p>
            <p className="lead">The harness is open, and it treats your folder the way it treats ours.</p>
          </div>
          <div className="hero-actions">
            <Link href="/run-it-yourself" className="btn btn-signal">
              Run it yourself
            </Link>
            <a href={`${MAIN_SITE_URL}/start`} className="btn btn-line">
              Talk to the lab
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

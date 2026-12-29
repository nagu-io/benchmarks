import Link from "next/link";
import { benchmarks } from "@/lib/data";
import { Wordmark } from "@/components/Mark";
import { ISSUES_URL, LAB_LOCATION, LAB_NAME, MAIN_SITE_URL, NAV, REPO_URL, SUITE_LINKS } from "@/lib/site";

export function Footer() {
  const { charter, harness, generatedAt } = benchmarks;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-columns">
          <div className="footer-col">
            <p className="wordmark">
              <Wordmark />
            </p>
            <p className="note" style={{ marginTop: 14, maxWidth: "36ch" }}>
              Four benchmark suites for BPO work, published by {LAB_NAME} with their definitions, data, scorer and disputes
              process.
            </p>
            <p className="note" style={{ marginTop: 10 }}>
              {LAB_LOCATION}
            </p>
          </div>
          <div className="footer-col">
            <p className="footer-title">Suites</p>
            <ul className="footer-list">
              {SUITE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <p className="footer-title">How this is run</p>
            <ul className="footer-list">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <p className="footer-title">Elsewhere</p>
            <ul className="footer-list">
              <li>
                <a href={REPO_URL}>Data and code on GitHub</a>
              </li>
              <li>
                <a href={ISSUES_URL}>Ask or correct something</a>
              </li>
              <li>
                <a href={MAIN_SITE_URL}>{LAB_NAME}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            Charter {charter.version ?? "not set"}, harness {harness.version ?? "not set"}, built {generatedAt}
          </span>
          <span>Data CC BY 4.0. Code MIT.</span>
        </div>
      </div>
    </footer>
  );
}

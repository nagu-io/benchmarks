import type { Suite } from "@/lib/data";
import { repoPath } from "@/lib/site";

/** The commands, read from the suite's own reproduce file where one exists. */
export function Reproduce({ suite }: { suite: Suite }) {
  const { reproduce } = suite;
  return (
    <div className="stack-3">
      {reproduce.commands.map((c, i) => (
        <div key={i}>
          {c.heading ? <p className="code-heading">{c.heading}</p> : null}
          <pre className="code">
            <code>{c.code}</code>
          </pre>
        </div>
      ))}

      {reproduce.documents.length > 0 ? (
        <div>
          <ul className="prose-list">
            {reproduce.documents.map((d) => (
              <li key={d.path}>
                <a href={repoPath(d.path)}>{d.title}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

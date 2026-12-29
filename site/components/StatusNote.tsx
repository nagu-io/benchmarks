import Link from "next/link";

/** Where the suites stand today, in one place, so every page says it the same way. */
export function StatusNote({ exercise = false }: { exercise?: boolean }) {
  return (
    <div className="notes">
      <p>
        <strong>{exercise ? "No deployment has been scored yet." : "No system has been scored yet, ours included."}</strong>{" "}
        {exercise
          ? "The rubric and the exercises are built. A score needs a live deployment and an exercise window agreed in writing."
          : "The datasets, the prompts and the scorer are built and tested. A run also needs an account and a spending limit with each provider, and those are not in place yet."}{" "}
        <Link href="/methodology#10-current-status">Full status</Link>
      </p>
    </div>
  );
}

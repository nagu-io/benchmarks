import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero
      title="Page not found"
      lead="There is nothing at this address. It may have changed since the link was made."
      actions={
        <Link href="/" className="btn btn-signal">
          Go to the four suites
        </Link>
      }
    />
  );
}

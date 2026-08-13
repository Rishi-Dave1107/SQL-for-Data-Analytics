import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-wrap px-4 py-24 text-center sm:px-6">
      <p className="kicker">404</p>
      <h1 className="mt-2 text-4xl font-semibold">This asset is not in the catalog.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        The page you are looking for moved, was renamed, or never existed.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/insights" className="btn-secondary">
          Browse insights
        </Link>
      </div>
    </div>
  );
}

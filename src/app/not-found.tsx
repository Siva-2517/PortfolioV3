import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap section">
      <h1 className="text-4xl">Page not found</h1>
      <Link className="button primary mt-8" href="/">
        Back to the portfolio
      </Link>
    </div>
  );
}

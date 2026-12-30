import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-extrabold text-ink">Page not found</h1>
      <p className="mt-3"><Link className="link" href="/">Go to the calculators</Link></p>
    </div>
  );
}

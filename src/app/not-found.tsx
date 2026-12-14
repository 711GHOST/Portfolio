import Link from "next/link";

export default function NotFound() {
  return (
    <main className="message-page">
      <h1>
        404<span>.</span>
      </h1>
      <p>This page doesn’t exist.</p>
      <Link className="pill primary" href="/">
        Back to home
      </Link>
    </main>
  );
}

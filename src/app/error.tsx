"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="message-page">
      <h1>
        Oops<span>.</span>
      </h1>
      <p>The portfolio couldn’t load.</p>
      <button className="pill primary" onClick={reset}>
        Try again
      </button>
    </main>
  );
}

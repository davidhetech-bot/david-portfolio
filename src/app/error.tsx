"use client";

/** Shown if something goes wrong in the browser (for example an old cached copy after an update). */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-muted">This usually fixes itself with a fresh reload.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button className="btn btn-primary" onClick={() => window.location.reload()}>Reload page</button>
          <button className="btn btn-ghost" onClick={() => reset()}>Try again</button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-bg text-text min-h-screen p-8 font-sans">
      <div className="mx-auto max-w-prose space-y-6">
        <h1 className="text-4xl font-bold tracking-tight text-text">
          AiToolCompare
        </h1>
        <p className="text-lg text-text-muted">
          Independent AI tool reviews for therapists, real estate agents, and teachers.
        </p>
        <div className="bg-bg-subtle border border-border rounded-lg p-6 space-y-2">
          <p className="text-text-subtle text-sm">Design tokens working:</p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-accent text-white text-sm px-3 py-1 rounded">bg-accent</span>
            <span className="bg-accent-bg text-accent-text text-sm px-3 py-1 rounded">bg-accent-bg</span>
            <span className="bg-bg-muted border border-border-strong text-sm px-3 py-1 rounded">bg-bg-muted</span>
            <span className="text-success text-sm px-3 py-1">text-success</span>
            <span className="text-warning text-sm px-3 py-1">text-warning</span>
            <span className="text-error text-sm px-3 py-1">text-error</span>
          </div>
        </div>
      </div>
    </main>
  );
}

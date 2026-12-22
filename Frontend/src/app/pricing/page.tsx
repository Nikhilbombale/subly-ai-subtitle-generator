export default function PricingPage() {
  return (
    <main className="min-h-screen bg-ink-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-ink-900">
          Choose Your Plan
        </h1>

        <p className="mt-2 text-ink-500">
          Simple plans for your subtitle generation needs.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card p-8">
            <h2 className="text-xl font-bold">Free</h2>
            <p className="mt-4 text-3xl font-bold">₹0</p>
            <p className="mt-2 text-sm text-ink-500">For getting started</p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>✓ Upload videos</li>
              <li>✓ Generate subtitles</li>
              <li>✓ View SRT files</li>
              <li>✓ Download subtitles</li>
            </ul>
          </div>

          <div className="card border-2 border-brand-500 p-8">
            <h2 className="text-xl font-bold">Pro</h2>
            <p className="mt-4 text-3xl font-bold">Coming Soon</p>
            <p className="mt-2 text-sm text-ink-500">
              For advanced users
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>✓ More upload capacity</li>
              <li>✓ Faster processing</li>
              <li>✓ Advanced subtitle features</li>
              <li>✓ Priority support</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

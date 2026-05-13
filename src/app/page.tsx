import CreateLinkForm from "@/components/CreateLinkForm";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-sp-border bg-sp-card/60 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-hero-gradient flex items-center justify-center text-sm font-bold">
              ✦
            </div>
            <span className="font-bold text-lg tracking-tight">
              StellarPay<span className="text-sp-blue"> Links</span>
            </span>
          </div>
          <a
            href="https://github.com/Klyvora/stellarpay-links"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-sp-muted hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — hero */}
          <div className="space-y-6 lg:pt-4">
            <div>
              <h1 className="text-4xl font-bold text-white leading-tight">
                Request payments on Stellar.
                <span className="text-sp-blue"> Share a link.</span>
              </h1>
              <p className="text-sp-muted mt-4 leading-relaxed">
                Create a shareable payment request URL in seconds. Anyone with
                a Freighter wallet can pay you in one click. No account
                required. No fees to create a link.
              </p>
            </div>

            {/* How it works */}
            <div className="space-y-4">
              {[
                {
                  n: "1",
                  title: "Set your details",
                  body: "Enter your Stellar address or connect Freighter. Set the amount, asset, and an optional memo.",
                },
                {
                  n: "2",
                  title: "Generate your link",
                  body: "Click Generate. Your payment parameters are encoded into a shareable URL — no server, no custody.",
                },
                {
                  n: "3",
                  title: "Share and get paid",
                  body: "Send the link via WhatsApp, email, or anywhere. The payer connects Freighter and sends in one click.",
                },
              ].map((step) => (
                <div key={step.n} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-sp-blue/10 border border-sp-blue/20 text-sp-blue flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    {step.n}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">
                      {step.title}
                    </p>
                    <p className="text-sp-muted text-sm mt-0.5 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Asset badges */}
            <div>
              <p className="text-xs text-sp-muted mb-2">Supports</p>
              <div className="flex flex-wrap gap-2">
                {["XLM", "USDC", "EURC", "BTC", "ETH", "Any SEP-41 asset"].map(
                  (a) => (
                    <span
                      key={a}
                      className="badge bg-sp-card border border-sp-border text-sp-muted"
                    >
                      {a}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="card">
            <h2 className="font-semibold text-base text-white mb-6">
              Create a payment link
            </h2>
            <CreateLinkForm />
          </div>
        </div>
      </main>

      <footer className="border-t border-sp-border py-6 text-center">
        <p className="text-xs text-sp-muted">
          StellarPay Links is open source on{" "}
          <a
            href="https://github.com/Klyvora/stellarpay-links"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sp-blue hover:underline"
          >
            GitHub
          </a>
          . No custody. No accounts. Payments go directly on the Stellar
          network.
        </p>
      </footer>
    </div>
  );
}
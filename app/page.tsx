export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          SaaS Profit Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Find Hidden Costs Eating Your{' '}
          <span className="text-[#58a6ff]">Subscription Profits</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your Stripe or Paddle account and instantly surface failed payments, churn triggers, and cost leaks draining your MRR — with actionable fixes.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors duration-150"
        >
          Start Finding Leaks — $16/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No credit card surprises.</p>

        {/* Social proof strip */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl bg-[#161b22] p-6">
          <div>
            <p className="text-2xl font-bold text-white">$4,200</p>
            <p className="text-xs text-[#8b949e] mt-1">avg monthly leaks found</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">94%</p>
            <p className="text-xs text-[#8b949e] mt-1">failed payment recovery rate</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">3 min</p>
            <p className="text-xs text-[#8b949e] mt-1">to first insight</p>
          </div>
        </div>
      </section>

      {/* Features row */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: '🔍', title: 'Failed Payment Tracker', desc: 'Catch and recover involuntary churn before it compounds.' },
            { icon: '📉', title: 'Churn Pattern Analysis', desc: 'See exactly which plans and cohorts are bleeding subscribers.' },
            { icon: '📊', title: 'Monthly ROI Reports', desc: 'Automated PDF reports showing recovered revenue vs. tool cost.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#21262d] rounded-xl p-5">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold text-sm mb-1">{f.title}</h3>
              <p className="text-[#8b949e] text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$16</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Stripe & Paddle integration',
              'Failed payment recovery alerts',
              'Churn cohort analysis',
              'Cost leak dashboard',
              'Automated monthly PDF reports',
              'Email digest every Monday',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-150"
          >
            Get Started Now
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">30-day money-back guarantee</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which billing platforms do you support?',
              a: 'We currently support Stripe and Paddle via their official APIs. More platforms are on the roadmap.',
            },
            {
              q: 'How quickly will I see results?',
              a: 'Connect your account and get your first profit leak report within 3 minutes. Most users find recoverable revenue on day one.',
            },
            {
              q: 'Is my billing data secure?',
              a: 'We use read-only API scopes — we never touch your payouts or customer data. All data is encrypted in transit and at rest.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-5">
              <p className="text-white font-semibold text-sm mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Subscription Profit Leak Finder. All rights reserved.
      </footer>
    </main>
  )
}

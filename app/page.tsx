import Threads from "@/components/threads"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen px-6">
        <div className="absolute inset-0 opacity-30">
          <Threads color={[0.5, 0.3, 1]} amplitude={1.2} distance={0.1} enableMouseInteraction={true} />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="mb-6">
            <span className="inline-block px-4 py-1.5 text-sm font-medium glass rounded-full text-primary mb-8">
              The Predictive Engine for South African Business Success
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            Transform Ambition into <span className="text-primary">Stability</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty">
            Eliminate the Startup Failure Gap, One Strategy at a Time. Your success is South Africa's opportunity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/analyze"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Start Building a Legacy
            </a>
            <a
              href="/waitlist"
              className="px-8 py-4 glass rounded-full font-medium hover:bg-white/20 transition-colors"
            >
              Join Praevis X Today
            </a>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Praevis X Exists</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The high rate of startup failure in South Africa is not just a business problem—it is a societal crisis
              that perpetuates high unemployment.
            </p>
          </div>

          <div className="glass p-12 rounded-3xl max-w-4xl mx-auto">
            <p className="text-lg text-foreground/90 leading-relaxed">
              Every successful, stable business is a pillar of job creation. Praevis X was built on a singular mission:
              to radically shift the odds of success for local entrepreneurs. We ensure your foundational strategy is
              sound, your growth is predictable, and your business survives and thrives, becoming a secure source of
              employment for the future.
            </p>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Real-Time Strategic Validation & Risk Mapping</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stop guessing and start knowing. Our platform uses advanced modeling to instantly analyze your business
              model against local and global market dynamics.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-3xl">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Risk Scorecard</h3>
              <p className="text-muted-foreground">
                Immediate assessment of your market, financial, and operational vulnerability before you launch or
                scale.
              </p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Optimal Resource Allocation</h3>
              <p className="text-muted-foreground">
                Guidance on where to invest your limited seed capital for maximum impact and stability.
              </p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Scenario Planning</h3>
              <p className="text-muted-foreground">
                Run "what-if" simulations to prepare your business for economic volatility and market changes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Jarvis Differentiator Section */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Your Business's Jarvis</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Traditional tools only track past performance. Praevis X is fundamentally different because it is
                designed to become the Jarvis to your business.
              </p>
              <p className="text-lg text-muted-foreground">
                By integrating seamlessly with all your operational systems, Praevis X learns and understands every
                nuance of your processes. We don't just show you where you've been; we use predictive analytics to
                ensure all future decisions are strategically sound, mapping the most secure, high-growth paths forward.
              </p>
            </div>
            <div className="glass p-12 rounded-3xl">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Comprehensive Integration</h3>
                    <p className="text-sm text-muted-foreground">
                      Connects with all your operational systems to understand your business holistically
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Predictive Analytics</h3>
                    <p className="text-sm text-muted-foreground">
                      Uses AI to forecast outcomes and recommend optimal strategic paths
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Long-term Success</h3>
                    <p className="text-sm text-muted-foreground">
                      Essential for surviving volatile early years and guaranteeing growth
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Roadmap Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The Future Roadmap</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              As your business grows, Praevis X evolves with you. These modules help you scale nationally and rapidly
              increase your job creation capacity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-3xl border-2 border-primary/30">
              <div className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full mb-4">
                COMING SOON
              </div>
              <h3 className="text-2xl font-bold mb-4">TalentMatch AI</h3>
              <p className="text-muted-foreground mb-4">
                Directly tackle the skills gap. Leverage AI to match your specific job requirements with the
                highest-potential, upskilled, and available local talent.
              </p>
              <p className="text-sm text-primary font-medium">Reduces unemployment through smart hiring</p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">ScaleUp Predictive Analytics</h3>
              <p className="text-muted-foreground mb-4">
                Built for expansion. Identify the next most viable geographical markets for your product or service,
                complete with logistical and regulatory risk assessments.
              </p>
              <p className="text-sm text-muted-foreground font-medium">Example: Gauteng to Western Cape expansion</p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Investor Readiness Command</h3>
              <p className="text-muted-foreground mb-4">
                Streamline fundraising. Automatically compile all necessary financial projections, growth metrics, and
                risk mitigation documentation into a single package.
              </p>
              <p className="text-sm text-muted-foreground font-medium">Ready for SA and international investors</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Start Building a Legacy, Not Just a Business
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join Praevis X today and radically shift the odds of success for your South African startup.
          </p>
          <a
            href="/waitlist"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            Join Praevis X Today
          </a>
        </div>
      </section>
    </main>
  )
}

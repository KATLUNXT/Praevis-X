export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-[60vh] px-6 pt-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            The Predictive Engine for <span className="text-primary">South African Business Success</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-pretty">
            Radically shifting the odds of success for local entrepreneurs through predictive analytics and strategic
            validation.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">The Core Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                The high rate of startup failure in South Africa is not just a business problem—it is a societal crisis
                that perpetuates high unemployment. Every successful, stable business is a pillar of job creation.
              </p>
              <p className="text-lg text-muted-foreground">
                Praevis X was built on a singular mission: to radically shift the odds of success for local
                entrepreneurs. We ensure your foundational strategy is sound, your growth is predictable, and your
                business survives and thrives, becoming a secure source of employment for the future.
              </p>
            </div>
            <div className="glass p-12 rounded-3xl">
              <div className="space-y-8">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">Stability</div>
                  <p className="text-muted-foreground">Transform ambition into sustainable business success</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">Employment</div>
                  <p className="text-muted-foreground">Every success creates secure jobs for South Africans</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">Prediction</div>
                  <p className="text-muted-foreground">Ensure all future decisions are strategically sound</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How Praevis X Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We pinpoint critical vulnerabilities in your strategy and provide actionable steps to mitigate risk before
              you launch or scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Submit Your Strategy</h3>
              <p className="text-muted-foreground">
                Describe your business model and target market—we analyze against local and global dynamics.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Risk Assessment</h3>
              <p className="text-muted-foreground">
                Get immediate assessment of market, financial, and operational vulnerabilities with our Risk Scorecard.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Resource Optimization</h3>
              <p className="text-muted-foreground">
                Receive guidance on where to invest your limited seed capital for maximum impact and stability.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">4</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Scenario Planning</h3>
              <p className="text-muted-foreground">
                Run "what-if" simulations to prepare your business for economic volatility and market changes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Jarvis Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Your Business's Jarvis</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Traditional tools only track past performance. Praevis X is fundamentally different.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Seamless Integration</h3>
              <p className="text-muted-foreground">
                By integrating with all your operational systems, Praevis X learns and understands every nuance of your
                processes. We become an extension of your business intelligence.
              </p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Predictive Foresight</h3>
              <p className="text-muted-foreground">
                We don't just show you where you've been; we use predictive analytics to ensure all future decisions are
                strategically sound, mapping the most secure, high-growth paths forward.
              </p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Long-term Success</h3>
              <p className="text-muted-foreground">
                This level of comprehensive, informed foresight is essential for surviving the volatile early years and
                guaranteeing long-term success in the South African market.
              </p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Continuous Learning</h3>
              <p className="text-muted-foreground">
                As your business evolves, Praevis X evolves with you, constantly refining its understanding and
                recommendations based on your unique journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Modules Section */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Scaling Your Impact</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              As your business grows, Praevis X evolves with you. These upcoming modules help you institutionalize
              success and scale nationally.
            </p>
          </div>

          <div className="space-y-6">
            <div className="glass p-8 rounded-3xl">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-2xl font-bold">TalentMatch AI</h3>
                    <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">
                      COMING SOON
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-2">
                    Directly tackle the skills gap. This module leverages AI to match your specific job requirements
                    with the highest-potential, upskilled, and available local talent, directly contributing to the
                    reduction of unemployment.
                  </p>
                  <p className="text-sm text-primary font-medium">Focus: Reducing unemployment through smart hiring</p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">ScaleUp Predictive Analytics</h3>
                  <p className="text-muted-foreground mb-2">
                    Built for expansion. Identify the next most viable geographical markets (e.g., Gauteng to Western
                    Cape) for your product or service, complete with logistical and regulatory risk assessments.
                  </p>
                  <p className="text-sm text-primary font-medium">Focus: National expansion with confidence</p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Investor Readiness Command</h3>
                  <p className="text-muted-foreground mb-2">
                    Streamline fundraising. Automatically compile all necessary financial projections, growth metrics,
                    and risk mitigation documentation into a single, comprehensive package ready for South African and
                    international investors.
                  </p>
                  <p className="text-sm text-primary font-medium">Focus: Accelerating fundraising success</p>
                </div>
              </div>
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
            Join Praevis X and radically shift the odds of success for your South African startup.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/waitlist"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Join Praevis X Today
            </a>
            <a href="/contact" className="px-8 py-4 glass rounded-full font-medium hover:bg-white/20 transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

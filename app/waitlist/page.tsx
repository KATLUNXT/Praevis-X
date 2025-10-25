"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export default function WaitlistPage() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setStatus("loading")
    setErrorMessage("")

    try {
      const { error } = await supabase.from("waitlist").insert({
        email,
        name: name || null,
        company: company || null,
      })

      if (error) {
        if (error.code === "23505") {
          // Unique constraint violation
          throw new Error("This email is already on the waitlist!")
        }
        throw error
      }

      setStatus("success")
      setEmail("")
      setName("")
      setCompany("")
    } catch (error: unknown) {
      setStatus("error")
      setErrorMessage(error instanceof Error ? error.message : "An error occurred")
    }
  }

  if (status === "success") {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass p-12 rounded-3xl">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">You're on the list!</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Thank you for joining the Praevis X waitlist. We'll notify you as soon as we launch.
            </p>
            <a
              href="/"
              className="inline-block px-8 py-4 glass rounded-full font-medium hover:bg-white/20 transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 text-sm font-medium glass rounded-full text-primary mb-8">
              Early Access
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              Join the <span className="text-primary">Waitlist</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-pretty">
              Be among the first to experience the cognitive OS for startups. Get early access and exclusive benefits.
            </p>
          </div>

          <div className="glass p-8 md:p-12 rounded-3xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background/50 border-white/10 h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name" className="text-base">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-background/50 border-white/10 h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-base">
                  Company
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Your Startup"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="bg-background/50 border-white/10 h-12 text-base"
                />
              </div>

              {status === "error" && <p className="text-sm text-red-400">{errorMessage}</p>}

              <Button
                type="submit"
                disabled={status === "loading"}
                className="w-full h-12 text-base bg-primary text-primary-foreground hover:opacity-90"
              >
                {status === "loading" ? "Joining..." : "Join Waitlist"}
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                By joining, you agree to receive updates about Praevis X. Unsubscribe anytime.
              </p>
            </form>
          </div>

          {/* Benefits Section */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Early Access</h3>
              <p className="text-sm text-muted-foreground">Be the first to try Praevis X</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Special Pricing</h3>
              <p className="text-sm text-muted-foreground">Exclusive discounts for early adopters</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                  />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Shape the Product</h3>
              <p className="text-sm text-muted-foreground">Your feedback will guide development</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

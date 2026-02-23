import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check, ChevronRight, Mail, Shield, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

// Braden Earps — One-page luxury landing (Option A)
// CTA: "Contact me"
// Next: purchase a domain, set up email, and wire the form to Formspree/Supabase/serverless.

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function LuxuryLanding() {
  const year = useMemo(() => new Date().getFullYear(), []);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  // Change once you buy a domain (ex: braden@bradenearps.com)
  const CONTACT_EMAIL = "you@yourdomain.com"; // change after you purchase your domain

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sent");

    // Simple fallback: opens an email draft. Replace with a real backend when ready.
    const subject = "Website inquiry";
    const body = `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\nMessage:\n${form.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Subtle background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-zinc-800/20 blur-3xl" />
        <div className="absolute -bottom-52 right-[-140px] h-[520px] w-[520px] rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute -bottom-40 left-[-160px] h-[520px] w-[520px] rounded-full bg-amber-500/5 blur-3xl" />
      </div>

      {/* Nav */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl border border-zinc-800 bg-zinc-900/60 shadow-sm">
            <span className="font-serif text-lg tracking-wide text-amber-200">EE</span>
          </div>
          <div className="leading-tight">
            <div className="font-serif text-base tracking-wide">Braden Earps</div>
            <div className="text-xs text-zinc-400">Entrepreneur • Broker • Builder</div>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          <a className="hover:text-zinc-100" href="#services">Services</a>
          <a className="hover:text-zinc-100" href="#proof">Proof</a>
          <a className="hover:text-zinc-100" href="#process">Process</a>
          <a className="hover:text-zinc-100" href="#contact">Contact</a>
        </nav>

        <div className="flex items-center gap-3">
          <Button className="bg-amber-200 text-zinc-950 hover:bg-amber-100" asChild>
            <a href="#contact">
              <Mail className="mr-2 h-4 w-4" /> Contact me
            </a>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-8">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
            <Badge className="mb-4 bg-amber-200/10 text-amber-200 border border-amber-200/20">
              Understated luxury • High-trust execution
            </Badge>

            <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-5xl">
              A personal brand site that turns attention into trust—and trust into opportunity.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
              Quiet confidence. Clear direction. A presence that reads as disciplined and dependable.
              Built to introduce who you are, what you do, and how to reach you—without theatrics.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button className="bg-amber-200 text-zinc-950 hover:bg-amber-100" size="lg" asChild>
                <a href="#contact">
                  Contact me <ChevronRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="bg-zinc-900/60 border border-zinc-800 hover:bg-zinc-900"
                asChild
              >
                <a href="#services">See what’s included</a>
              </Button>
            </div>

            <div className="mt-7 grid gap-3 text-sm text-zinc-300 sm:grid-cols-2">
              {["Mobile-first + fast", "SEO-ready structure", "Luxury-grade design", "Lead capture built-in"].map(
                (t) => (
                  <div key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-amber-200" />
                    <span>{t}</span>
                  </div>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="relative"
          >
            <Card className="border-zinc-800 bg-zinc-900/50 shadow-lg rounded-2xl">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Executive Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 grid h-9 w-9 place-items-center rounded-2xl border border-zinc-800 bg-zinc-950/60">
                      <Sparkles className="h-4 w-4 text-amber-200" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">Positioning</div>
                      <div className="text-sm text-zinc-400">Clear offer, premium signal, zero clutter.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 grid h-9 w-9 place-items-center rounded-2xl border border-zinc-800 bg-zinc-950/60">
                      <Shield className="h-4 w-4 text-amber-200" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">Trust</div>
                      <div className="text-sm text-zinc-400">Proof, process, and clarity—buyers relax and convert.</div>
                    </div>
                  </div>
                </div>

                <Separator className="bg-zinc-800" />

                <div className="space-y-3">
                  <div className="text-sm font-medium">Ideal for</div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Real estate / brokerage",
                      "Fitness coaching",
                      "Marketing services",
                      "Private club waitlist",
                      "Entrepreneurship",
                    ].map((b) => (
                      <Badge
                        key={b}
                        className="bg-zinc-950/50 border border-zinc-800 text-zinc-200"
                      >
                        {b}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator className="bg-zinc-800" />

                <div className="rounded-2xl border border-amber-200/20 bg-amber-200/5 p-4">
                  <div className="text-sm font-medium text-amber-200">Default CTA</div>
                  <div className="mt-1 text-sm text-zinc-300">“Contact me” — direct, clean, and frictionless.</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Services */}
        <section id="services" className="mt-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-serif text-3xl">What I’m about</h2>
            <p className="mt-3 max-w-3xl text-zinc-300">
              This page is a personal brand foundation—built to communicate standards, direction, and intent. Simple, legible, and quietly premium.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Focus",
                points: ["Entrepreneurial execution", "Brokerage mindset", "Discipline + consistency", "Long-term thinking"],
              },
              {
                title: "Standards",
                points: ["Clear communication", "High-integrity work", "Tasteful presentation", "On-time follow-through"],
              },
              {
                title: "Contact",
                points: ["Direct outreach", "Opportunities + partnerships", "Client inquiries", "Media / speaking"],
              },
            ].map((c) => (
              <Card key={c.title} className="rounded-2xl border-zinc-800 bg-zinc-900/40 shadow-sm">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">{c.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-zinc-300">
                  {c.points.map((p) => (
                    <div key={p} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-amber-200" />
                      <span>{p}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Proof */}
        <section id="proof" className="mt-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-serif text-3xl">Highlights</h2>
            <p className="mt-3 max-w-3xl text-zinc-300">
              Keep it understated. A few real points of credibility beat a wall of claims.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {["Replace with your metric", "Replace with your metric", "Replace with your metric"].map((k) => (
              <Card key={k} className="rounded-2xl border-zinc-800 bg-zinc-900/40">
                <CardContent className="p-6">
                  <div className="text-xl font-serif text-amber-200">{k}</div>
                  <div className="mt-2 text-sm text-zinc-400">
                    Examples: deals closed, pipeline created, promotions, performance numbers, turnaround time, consistency wins.
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[1, 2].map((i) => (
              <Card key={i} className="rounded-2xl border-zinc-800 bg-zinc-900/40">
                <CardContent className="p-6">
                  <div className="text-sm text-zinc-300">
                    “Add your best testimonial here. Keep it specific: what changed, how fast, and why it mattered.”
                  </div>
                  <div className="mt-4 text-xs text-zinc-500">— Client Name, Title / Company</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="mt-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-serif text-3xl">My approach</h2>
            <p className="mt-3 max-w-3xl text-zinc-300">
              A simple philosophy: clarity, discipline, and relentless follow-through.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {["1) Clarify", "2) Execute", "3) Refine"].map((t, idx) => (
              <Card key={t} className="rounded-2xl border-zinc-800 bg-zinc-900/40">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="font-serif text-xl">{t}</div>
                    <Badge className="bg-amber-200/10 text-amber-200 border border-amber-200/20">Step {idx + 1}</Badge>
                  </div>
                  <div className="mt-3 text-sm text-zinc-300">
                    {idx === 0 && "Clarify the goal, the standard, and the next move. No drift."}
                    {idx === 1 && "Execute with focus. Do the work. Protect the reputation."}
                    {idx === 2 && "Refine based on reality. Measure, adjust, and compound."}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-serif text-3xl">Get in touch</h2>
            <p className="mt-3 max-w-3xl text-zinc-300">
              If you’d like to connect—client work, partnerships, or opportunities—send a concise note. I’ll respond promptly.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-5">
            <Card className="md:col-span-3 rounded-2xl border-zinc-800 bg-zinc-900/40">
              <CardContent className="p-6">
                {status === "sent" ? (
                  <div className="space-y-2">
                    <div className="font-serif text-xl text-amber-200">Message drafted.</div>
                    <div className="text-sm text-zinc-300">
                      Your email client should have opened. If not, copy your message and send it to:{" "}
                      <span className="text-amber-200">{CONTACT_EMAIL}</span>
                    </div>
                    <Button
                      className="mt-2 bg-amber-200 text-zinc-950 hover:bg-amber-100"
                      onClick={() => setStatus("idle")}
                    >
                      Send another
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-xs text-zinc-400">Name</label>
                        <Input
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="bg-zinc-950/40 border-zinc-800"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-zinc-400">Email</label>
                        <Input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@domain.com"
                          className="bg-zinc-950/40 border-zinc-800"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-zinc-400">Company (optional)</label>
                      <Input
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company / brand"
                        className="bg-zinc-950/40 border-zinc-800"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-zinc-400">Message</label>
                      <Textarea
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="What are you looking to build? What’s the goal? Any deadlines?"
                        className="min-h-[140px] bg-zinc-950/40 border-zinc-800"
                        required
                      />
                    </div>

                    <Button className="w-full bg-amber-200 text-zinc-950 hover:bg-amber-100" type="submit" size="lg">
                      <Mail className="mr-2 h-4 w-4" /> Contact me
                    </Button>

                    <div className="text-xs text-zinc-500">
                      Note: this form currently opens an email draft (mailto). When you buy a domain, we’ll wire this
                      to a proper form endpoint and store leads.
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>

            <Card className="md:col-span-2 rounded-2xl border-zinc-800 bg-zinc-900/40">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-zinc-300">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
                  <div className="text-xs text-zinc-400">Email</div>
                  <div className="mt-1 text-amber-200">{CONTACT_EMAIL}</div>
                  <div className="mt-2 text-xs text-zinc-500">
                    Swap this after you purchase a domain.
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
                  <div className="text-xs text-zinc-400">Fast wins</div>
                  <ul className="mt-2 space-y-2">
                    {["Buy domain", "Set up business email", "Add 1–2 proof points", "Publish + share"].map((t) => (
                      <li key={t} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-amber-200" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-zinc-900/70 pt-8 text-sm text-zinc-500">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>© {year} Braden Earps. All rights reserved.</div>
            <div className="flex gap-4">
              <a className="hover:text-zinc-300" href="#services">Services</a>
              <a className="hover:text-zinc-300" href="#contact">Contact</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

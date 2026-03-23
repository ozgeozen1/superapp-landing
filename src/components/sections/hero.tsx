import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-24 px-6 md:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-clay/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-accent-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <Badge className="mb-6">
            <Sparkles size={12} />
            AI-Powered Personal Coaching
          </Badge>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-ink leading-[1.05]">
            Your growth,
            <br />
            <span className="text-clay">guided by AI.</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed max-w-xl mx-auto">
            Choose AI coaches that learn your patterns, adapt to your mood, and
            generate personalized tasks, reflections, and insights every single day.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Button size="lg" href="#cta">
              Start Your Journey
              <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button variant="secondary" size="lg" href="#how-it-works">
              See How It Works
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted">
            Free to start. No credit card required.
          </p>
        </div>

        {/* Hero visual — app preview */}
        <div className="mt-20 relative">
          <div className="mx-auto max-w-sm">
            <div className="bg-card rounded-3xl shadow-2xl shadow-ink/10 border border-border overflow-hidden">
              {/* Status bar */}
              <div className="bg-ink text-white px-6 py-3 flex items-center justify-between text-xs">
                <span className="font-medium">9:41</span>
                <div className="flex gap-1.5">
                  <div className="w-4 h-2 rounded-sm bg-white/80" />
                  <div className="w-4 h-2 rounded-sm bg-white/60" />
                  <div className="w-4 h-2 rounded-sm bg-white/40" />
                </div>
              </div>

              {/* App content */}
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted">Good morning</p>
                    <h3 className="text-xl font-bold text-ink">Welcome back</h3>
                  </div>
                  <div className="flex items-center gap-2 bg-accent-orange/10 px-3 py-1.5 rounded-full">
                    <span className="text-accent-orange text-lg">🔥</span>
                    <span className="text-sm font-bold text-accent-orange">12</span>
                  </div>
                </div>

                {/* Task cards */}
                <div className="space-y-3">
                  <div className="bg-paper rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent-purple/10 flex items-center justify-center mt-0.5">
                        <span className="text-sm">🧠</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-ink">
                          Morning Mindset
                        </p>
                        <p className="text-xs text-muted mt-0.5">
                          Write 3 things you&apos;re grateful for today
                        </p>
                      </div>
                      <div className="w-5 h-5 rounded-full border-2 border-border" />
                    </div>
                  </div>

                  <div className="bg-paper rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent-blue/10 flex items-center justify-center mt-0.5">
                        <span className="text-sm">📋</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-ink">
                          Plan Your Day
                        </p>
                        <p className="text-xs text-muted mt-0.5">
                          Identify your top 3 priorities before 10am
                        </p>
                      </div>
                      <div className="w-5 h-5 rounded-full border-2 border-accent-green bg-accent-green/20 flex items-center justify-center">
                        <svg
                          width="10"
                          height="8"
                          viewBox="0 0 10 8"
                          fill="none"
                          className="text-accent-green"
                        >
                          <path
                            d="M1 4L3.5 6.5L9 1"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="bg-paper rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center mt-0.5">
                        <span className="text-sm">💬</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-ink">
                          English Practice
                        </p>
                        <p className="text-xs text-muted mt-0.5">
                          Read an article and summarize in 3 sentences
                        </p>
                      </div>
                      <div className="w-5 h-5 rounded-full border-2 border-border" />
                    </div>
                  </div>
                </div>

                {/* Bottom nav hint */}
                <div className="flex justify-center gap-8 pt-3 border-t border-border">
                  {["Home", "Check-in", "Coaches", "Report", "Profile"].map(
                    (tab) => (
                      <div
                        key={tab}
                        className={`text-[10px] ${
                          tab === "Home" ? "text-clay font-semibold" : "text-muted"
                        }`}
                      >
                        {tab}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Floating elements */}
          <div className="hidden lg:block absolute top-12 left-8 bg-card rounded-2xl shadow-xl border border-border p-4 max-w-[200px]">
            <p className="text-xs text-muted mb-1">Weekly Growth</p>
            <p className="text-2xl font-bold text-ink">+12%</p>
            <div className="flex gap-0.5 mt-2">
              {[40, 55, 45, 65, 70, 60, 80].map((h, i) => (
                <div key={i} className="flex-1 flex items-end">
                  <div
                    className="w-full rounded-sm bg-clay/20"
                    style={{ height: `${h}%`, maxHeight: "40px" }}
                  >
                    <div
                      className="w-full rounded-sm bg-clay"
                      style={{ height: `${h}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block absolute top-32 right-8 bg-card rounded-2xl shadow-xl border border-border p-4 max-w-[220px]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-purple/10 flex items-center justify-center">
                <span>🧠</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Mindset Coach</p>
                <p className="text-xs text-muted">
                  &quot;Great progress on your gratitude practice this week!&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

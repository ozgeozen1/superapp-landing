import { Section, SectionHeader } from "@/components/ui/section";
import {
  Smartphone,
  Monitor,
  Shield,
  TrendingUp,
  Users,
  Bell,
} from "lucide-react";

const mobileFeatures = [
  {
    icon: TrendingUp,
    title: "Growth Dashboard",
    desc: "Streak, tasks, scores, and daily insights all in one home screen.",
  },
  {
    icon: Shield,
    title: "Streak Protection",
    desc: "Streak shields and recovery flow so one bad day doesn't erase your progress.",
  },
  {
    icon: Bell,
    title: "Smart Nudges",
    desc: "Intelligent notifications that know when to push and when to back off.",
  },
];

const dashboardFeatures = [
  {
    icon: Users,
    title: "User Management",
    desc: "View every user's growth data across 20+ categories.",
  },
  {
    icon: Monitor,
    title: "Content Monitoring",
    desc: "Review AI-generated tasks, reports, and coaching sessions.",
  },
  {
    icon: Shield,
    title: "Audit Logging",
    desc: "Every admin action is logged for full transparency.",
  },
];

export function Screens() {
  return (
    <Section id="preview">
      <SectionHeader
        badge="Preview"
        title="Built for users and admins"
        description="A mobile app for daily coaching and a full admin dashboard for monitoring and managing the platform."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Mobile */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-clay/10 flex items-center justify-center">
              <Smartphone size={20} className="text-clay" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink">Mobile App</h3>
              <p className="text-sm text-muted">iOS (React Native)</p>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="bg-ink rounded-3xl p-3 max-w-[280px] mx-auto mb-8">
            <div className="bg-card rounded-2xl overflow-hidden">
              <div className="bg-paper p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-ink">
                    Your Coaches
                  </span>
                  <span className="text-xs text-clay font-medium">
                    See all
                  </span>
                </div>
                {[
                  { emoji: "🧠", name: "Mindset", xp: "Level 3", bar: 65 },
                  { emoji: "📋", name: "Planning", xp: "Level 2", bar: 40 },
                  { emoji: "💬", name: "English", xp: "Level 1", bar: 15 },
                ].map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center gap-3 bg-card rounded-xl p-3"
                  >
                    <span className="text-lg">{c.emoji}</span>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-semibold text-ink">
                          {c.name}
                        </span>
                        <span className="text-[10px] text-muted">{c.xp}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 bg-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-clay rounded-full"
                          style={{ width: `${c.bar}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 space-y-3">
                <span className="text-sm font-bold text-ink">
                  This Week
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Tasks", value: "18/21" },
                    { label: "Check-ins", value: "6/7" },
                    { label: "Score", value: "72" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="bg-paper rounded-lg p-2 text-center"
                    >
                      <p className="text-sm font-bold text-ink">{s.value}</p>
                      <p className="text-[10px] text-muted">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {mobileFeatures.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-clay/10 flex items-center justify-center shrink-0">
                  <f.icon size={16} className="text-clay" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{f.title}</p>
                  <p className="text-sm text-muted">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center">
              <Monitor size={20} className="text-accent-blue" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink">Admin Dashboard</h3>
              <p className="text-sm text-muted">Next.js Web App</p>
            </div>
          </div>

          {/* Dashboard mockup */}
          <div className="bg-ink rounded-2xl p-2 mb-8">
            <div className="bg-card rounded-xl overflow-hidden">
              {/* Top bar */}
              <div className="bg-paper border-b border-border px-4 py-2 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-border rounded-md px-3 py-1">
                  <span className="text-[10px] text-muted">
                    admin.superapp.com
                  </span>
                </div>
              </div>

              <div className="flex">
                {/* Sidebar */}
                <div className="w-32 bg-paper border-r border-border p-3 space-y-2">
                  {["Dashboard", "Users", "Notifications"].map((item, i) => (
                    <div
                      key={item}
                      className={`text-[10px] px-2 py-1.5 rounded-md ${
                        i === 1
                          ? "bg-ink text-white font-medium"
                          : "text-muted"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="flex-1 p-4 space-y-3">
                  <p className="text-xs font-bold text-ink">User Details</p>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: "Streak", val: "12" },
                      { label: "Tasks", val: "156" },
                      { label: "Check-ins", val: "42" },
                      { label: "Score", val: "72" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="bg-paper rounded-lg p-2 text-center"
                      >
                        <p className="text-sm font-bold text-ink">{s.val}</p>
                        <p className="text-[9px] text-muted">{s.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {[
                      "Overview",
                      "Check-ins",
                      "Chat",
                      "Tasks",
                      "Goals",
                      "Patterns",
                    ].map((tab, i) => (
                      <span
                        key={tab}
                        className={`text-[9px] px-2 py-1 rounded-md ${
                          i === 0
                            ? "bg-ink text-white"
                            : "bg-paper text-muted"
                        }`}
                      >
                        {tab}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {dashboardFeatures.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center shrink-0">
                  <f.icon size={16} className="text-accent-blue" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{f.title}</p>
                  <p className="text-sm text-muted">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

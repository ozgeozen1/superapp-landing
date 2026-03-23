import { Section, SectionHeader } from "@/components/ui/section";

const coaches = [
  {
    emoji: "🧠",
    name: "Mindset Coach",
    personality: "Warm, empathetic, Socratic",
    focus: "Mental resilience, gratitude, self-awareness",
    description:
      "Guides you through reflection, gratitude practices, and reframing challenges. Asks thought-provoking questions rather than giving direct advice.",
    sampleTask: "Write down one belief that held you back this week and reframe it positively.",
    color: "from-accent-purple/10 to-accent-purple/5",
    accent: "text-accent-purple",
    accentBg: "bg-accent-purple/10",
  },
  {
    emoji: "📋",
    name: "Planning Coach",
    personality: "Structured, direct, action-oriented",
    focus: "Productivity, goal setting, time management",
    description:
      "Helps you break big goals into daily actions, build systems, and stay organized. Focused on measurable progress and accountability.",
    sampleTask: "Define your top 3 priorities for tomorrow and block time for each one.",
    color: "from-accent-blue/10 to-accent-blue/5",
    accent: "text-accent-blue",
    accentBg: "bg-accent-blue/10",
  },
  {
    emoji: "💬",
    name: "English Coach",
    personality: "Patient, encouraging, conversational",
    focus: "Communication, vocabulary, confidence",
    description:
      "Improves your English through daily reading, writing exercises, and conversation practice. Adapts difficulty to your current level.",
    sampleTask: "Read this article and summarize the main argument in 3 sentences.",
    color: "from-accent-green/10 to-accent-green/5",
    accent: "text-accent-green",
    accentBg: "bg-accent-green/10",
  },
];

export function Coaches() {
  return (
    <Section id="coaches" className="bg-paper">
      <SectionHeader
        badge="AI Coaches"
        title="Coaches with real personality"
        description="Each coach has a distinct style, remembers your conversations, and evolves their approach based on your progress and preferences."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {coaches.map((coach) => (
          <div
            key={coach.name}
            className={`bg-gradient-to-b ${coach.color} rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300`}
          >
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-14 h-14 rounded-2xl ${coach.accentBg} flex items-center justify-center text-2xl`}
                >
                  {coach.emoji}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink">{coach.name}</h3>
                  <p className={`text-xs font-medium ${coach.accent}`}>
                    {coach.personality}
                  </p>
                </div>
              </div>

              <p className="text-sm text-muted leading-relaxed">
                {coach.description}
              </p>

              <div className="bg-card rounded-xl p-4 border border-border">
                <p className="text-xs text-muted mb-1.5">Sample task</p>
                <p className="text-sm text-ink font-medium leading-relaxed">
                  &quot;{coach.sampleTask}&quot;
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted">Focus:</span>
                <span className="text-xs font-medium text-ink">
                  {coach.focus}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

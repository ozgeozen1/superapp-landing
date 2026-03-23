import { Section, SectionHeader } from "@/components/ui/section";
import {
  Brain,
  Target,
  MessageCircle,
  BarChart3,
  Flame,
  BookOpen,
  Trophy,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Coaches That Learn You",
    description:
      "Choose from specialized coaches — mindset, planning, English — each with a unique personality that adapts to your communication style and progress.",
    color: "bg-accent-purple/10 text-accent-purple",
  },
  {
    icon: Target,
    title: "Personalized Daily Tasks",
    description:
      "Every morning, get tasks generated specifically for you based on your goals, emotional state, coach mastery level, and recent patterns.",
    color: "bg-accent-blue/10 text-accent-blue",
  },
  {
    icon: MessageCircle,
    title: "Evening Reflections",
    description:
      "End your day with a guided check-in. Answer reflection questions, track your mood, and receive AI-powered feedback from each coach.",
    color: "bg-accent-green/10 text-accent-green",
  },
  {
    icon: BarChart3,
    title: "Weekly Growth Reports",
    description:
      "AI-generated weekly summaries showing consistency rates, mood trends, behavioral patterns, and actionable recommendations.",
    color: "bg-clay/10 text-clay",
  },
  {
    icon: Flame,
    title: "Streak & Accountability",
    description:
      "Build momentum with daily streaks. Streak shields protect you on tough days. Miss a day? A recovery flow helps you get back on track.",
    color: "bg-accent-orange/10 text-accent-orange",
  },
  {
    icon: BookOpen,
    title: "AI Journal Synthesis",
    description:
      "Your scattered reflections are synthesized into coherent journal entries. Get a personal portrait that evolves as you grow.",
    color: "bg-accent-pink/10 text-accent-pink",
  },
  {
    icon: Trophy,
    title: "Growth Challenges",
    description:
      "Take on 3, 7, 14, or 30-day challenges with daily tracking. Push your limits with structured programs tailored to your growth areas.",
    color: "bg-accent-orange/10 text-accent-orange",
  },
  {
    icon: Zap,
    title: "Pattern Detection",
    description:
      "AI detects your behavioral patterns weekly — mood correlations, timing preferences, struggle points — and adjusts coaching accordingly.",
    color: "bg-accent-purple/10 text-accent-purple",
  },
];

export function Features() {
  return (
    <Section id="features" className="bg-paper">
      <SectionHeader
        badge="Features"
        title="Everything you need to grow"
        description="A complete personal growth system powered by AI that adapts to your unique journey, not generic advice."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-card rounded-2xl p-6 border border-border hover:border-clay/30 hover:shadow-lg transition-all duration-300 group"
          >
            <div
              className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
            >
              <feature.icon size={22} />
            </div>
            <h3 className="text-base font-semibold text-ink mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

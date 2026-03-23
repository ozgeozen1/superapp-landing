import { Section, SectionHeader } from "@/components/ui/section";

const steps = [
  {
    number: "01",
    title: "Choose Your Coaches",
    description:
      "Sign up with Apple or Google and pick from specialized AI coaches. Each coach has a unique personality and coaching style that adapts to you over time.",
    visual: {
      type: "coaches" as const,
      items: [
        { emoji: "🧠", name: "Mindset", desc: "Build mental resilience" },
        { emoji: "📋", name: "Planning", desc: "Organize your life" },
        { emoji: "💬", name: "English", desc: "Improve communication" },
      ],
    },
  },
  {
    number: "02",
    title: "Complete Daily Tasks",
    description:
      "Every morning, your coaches generate personalized tasks based on your goals, mood patterns, and growth areas. Tasks adapt in difficulty as you progress.",
    visual: {
      type: "tasks" as const,
      items: [
        { text: "Write 3 things you're grateful for", done: true },
        { text: "Identify your top priority for today", done: true },
        { text: "Read 10 pages of your current book", done: false },
      ],
    },
  },
  {
    number: "03",
    title: "Reflect Each Evening",
    description:
      "Answer AI-generated reflection questions, log your mood, and receive personalized feedback from each coach. Build your streak one day at a time.",
    visual: {
      type: "checkin" as const,
      question: "What challenged you most today and how did you handle it?",
      mood: ["😔", "😐", "🙂", "😊", "🤩"],
      selectedMood: 3,
    },
  },
  {
    number: "04",
    title: "Watch Yourself Grow",
    description:
      "Weekly reports reveal patterns, monthly replays tell your story, and growth scores benchmark your progress. Your AI coaches remember everything and evolve with you.",
    visual: {
      type: "report" as const,
      stats: [
        { label: "Consistency", value: "86%" },
        { label: "Growth Score", value: "72" },
        { label: "Streak", value: "12 days" },
        { label: "Tasks Done", value: "34" },
      ],
    },
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeader
        badge="How It Works"
        title="Your daily growth ritual"
        description="A simple but powerful loop designed to create lasting change, not just momentary motivation."
      />

      <div className="space-y-24">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className={`flex flex-col ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            } items-center gap-12 lg:gap-20`}
          >
            {/* Text */}
            <div className="flex-1">
              <span className="text-sm font-mono font-bold text-clay">
                {step.number}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-ink mt-2">
                {step.title}
              </h3>
              <p className="text-muted mt-4 leading-relaxed text-lg">
                {step.description}
              </p>
            </div>

            {/* Visual */}
            <div className="flex-1 w-full max-w-md">
              <StepVisual visual={step.visual} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

type StepVisualProps = {
  visual:
    | {
        type: "coaches";
        items: { emoji: string; name: string; desc: string }[];
      }
    | { type: "tasks"; items: { text: string; done: boolean }[] }
    | {
        type: "checkin";
        question: string;
        mood: string[];
        selectedMood: number;
      }
    | {
        type: "report";
        stats: { label: string; value: string }[];
      };
};

function StepVisual({ visual }: StepVisualProps) {
  if (visual.type === "coaches") {
    return (
      <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
        {visual.items.map((coach) => (
          <div
            key={coach.name}
            className="flex items-center gap-4 p-3 rounded-xl bg-paper hover:bg-clay/5 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-clay/10 flex items-center justify-center text-xl">
              {coach.emoji}
            </div>
            <div>
              <p className="font-semibold text-ink">{coach.name} Coach</p>
              <p className="text-sm text-muted">{coach.desc}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (visual.type === "tasks") {
    return (
      <div className="bg-card rounded-2xl border border-border p-6 space-y-3">
        <p className="text-sm font-medium text-muted mb-4">Today&apos;s Tasks</p>
        {visual.items.map((task) => (
          <div
            key={task.text}
            className="flex items-center gap-3 p-3 rounded-xl bg-paper"
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                task.done
                  ? "border-accent-green bg-accent-green/20"
                  : "border-border"
              }`}
            >
              {task.done && (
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
              )}
            </div>
            <p
              className={`text-sm ${
                task.done ? "text-muted line-through" : "text-ink"
              }`}
            >
              {task.text}
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (visual.type === "checkin") {
    return (
      <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
        <p className="text-sm font-medium text-muted">Evening Check-in</p>
        <p className="text-ink font-medium leading-relaxed">
          {visual.question}
        </p>
        <div className="bg-paper rounded-xl p-4 h-20 flex items-start">
          <p className="text-sm text-muted">Type your reflection...</p>
        </div>
        <div>
          <p className="text-xs text-muted mb-2">How are you feeling?</p>
          <div className="flex gap-3">
            {visual.mood.map((emoji, i) => (
              <button
                key={i}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${
                  i === visual.selectedMood
                    ? "bg-clay/20 scale-125 ring-2 ring-clay/30"
                    : "bg-paper hover:bg-clay/10"
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl border border-border p-6">
      <p className="text-sm font-medium text-muted mb-4">Weekly Report</p>
      <div className="grid grid-cols-2 gap-4">
        {visual.stats.map((stat) => (
          <div key={stat.label} className="bg-paper rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-ink">{stat.value}</p>
            <p className="text-xs text-muted mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-1">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-sm bg-clay"
              style={{
                height: `${[30, 45, 35, 55, 60, 50, 70][i]}px`,
                opacity: 0.3 + i * 0.1,
              }}
            />
            <span className="text-[10px] text-muted">
              {["M", "T", "W", "T", "F", "S", "S"][i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

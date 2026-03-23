import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="cta" className="py-24 px-6 md:px-8">
      <div className="max-w-4xl mx-auto relative">
        {/* Background */}
        <div className="absolute inset-0 bg-ink rounded-3xl overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-clay/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-purple/10 rounded-full blur-3xl" />
        </div>

        <div className="relative text-center py-16 px-8 md:px-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Start growing today.
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-lg mx-auto leading-relaxed">
            Join thousands building better habits with AI coaches that truly
            understand them. Your first week is completely free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Button
              size="lg"
              className="bg-clay text-white hover:bg-clay-light shadow-lg shadow-clay/30"
            >
              Download for iOS
              <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="text-white/70 hover:text-white"
            >
              Join the Waitlist
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 mt-10 text-sm text-white/40">
            <span>Free to start</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>No credit card</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}

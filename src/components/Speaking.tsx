import { motion } from "framer-motion";
import { Mic, Users, TrendingUp, Brain, Shield } from "lucide-react";

const topics = [
  { icon: TrendingUp, label: "Starting Small Capital" },
  { icon: Shield, label: "Risk Management" },
  { icon: Brain, label: "Trading Psychology" },
  { icon: Users, label: "Consistency & Account Growth" },
];

const Speaking = () => {
  return (
    <section id="speaking" className="py-24 px-4">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Industry Participation</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Spaces & <span className="text-gradient-primary">Speaking</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl p-6 md:p-10 relative overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

          <div className="flex items-start gap-4 mb-6 relative">
            <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
              <Mic className="w-7 h-7 text-primary" />
            </div>
            <div>
              <div className="font-mono text-xs text-primary tracking-widest uppercase mb-1">Guest Speaker</div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">Trading Educational Space</h3>
              <p className="text-muted-foreground mt-1">Invited as a core speaker — Topic: Starting Small Capital as a Trader</p>
            </div>
          </div>

          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 relative">
            Shared lessons from personal trading experiences. Walked listeners through the practical realities of
            growing a small account — what works, what doesn't, and why most traders blow up before they ever
            understand the game.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-6 relative">
            {topics.map((t) => (
              <div key={t.label} className="flex items-center gap-3 bg-background/50 border border-border rounded-lg px-4 py-3">
                <t.icon className="w-5 h-5 text-primary shrink-0" />
                <span className="text-foreground font-medium text-sm">{t.label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-6 pt-6 border-t border-border relative">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gradient-primary">~400</div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-1">Live Listeners</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gradient-primary">Core</div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-1">Speaker Role</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gradient-primary">Live</div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-1">Educational Format</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Speaking;

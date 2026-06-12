import { motion } from "framer-motion";
import { Trophy, TrendingDown, BookOpen, AlertTriangle, Eye, Target, Compass } from "lucide-react";

const journal = [
  { icon: Trophy, label: "Wins", desc: "Plays that worked and why." },
  { icon: TrendingDown, label: "Losses", desc: "Where I got it wrong." },
  { icon: BookOpen, label: "Lessons", desc: "What each cycle taught me." },
  { icon: AlertTriangle, label: "Mistakes", desc: "Patterns I refuse to repeat." },
  { icon: Eye, label: "Observations", desc: "What the market is signaling." },
  { icon: Target, label: "Conviction Plays", desc: "Theses I actually back." },
  { icon: Compass, label: "Onchain Discoveries", desc: "Wallets, flows, narratives." },
];

const platforms = ["Pump.fun", "Axiom", "BullX", "GMGN", "Photon", "Hyperliquid"];

const DegenThesis = () => {
  return (
    <section id="degen" className="py-24 px-4">
      <div className="container max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-mono text-primary text-sm tracking-widest uppercase">Degen Thesis</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6 leading-tight">
              I don't chase charts. <br />
              <span className="text-gradient-primary">I build conviction.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              I study narratives, follow wallets, understand sentiment, and build a thesis before entering positions.
              Every trade has a "why." If I can't articulate it, I don't take it.
            </p>
            <p className="text-foreground text-lg leading-relaxed mb-6">
              And I document the journey publicly — wins, losses, lessons, mistakes, and everything between.
            </p>

            <div className="border-l-2 border-primary/60 pl-5 py-2 mb-6">
              <p className="text-foreground text-base md:text-lg leading-relaxed italic">
                "I don't claim to know everything.<br />
                I document what I learn.<br />
                I share what I discover.<br />
                I improve through experience."
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {platforms.map((p) => (
                <span key={p} className="font-mono text-xs bg-secondary/15 text-foreground border border-secondary/30 px-3 py-1.5 rounded-md">
                  {p}
                </span>
              ))}
            </div>
          </motion.div>

          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
              The Public Journal
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {journal.map((r, i) => (
                <motion.div
                  key={r.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card border border-border rounded-xl p-4 flex items-start gap-3 hover:border-primary/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <r.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-foreground font-semibold text-sm">{r.label}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{r.desc}</div>
                  </div>
                </motion.div>
              ))}
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-4 flex items-center">
                <p className="text-foreground text-sm leading-snug font-semibold">
                  Building publicly. <span className="text-primary">Every step on-record.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DegenThesis;

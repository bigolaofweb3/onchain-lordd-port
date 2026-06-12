import { motion } from "framer-motion";
import { Target, BookOpen, Eye, Crosshair, Lightbulb } from "lucide-react";

const roles = [
  { icon: Lightbulb, label: "Narrative Researcher" },
  { icon: Eye, label: "Market Observer" },
  { icon: BookOpen, label: "Thesis Builder" },
  { icon: Target, label: "Trading Student" },
  { icon: Crosshair, label: "Opportunity Hunter" },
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
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Every trade has a "why." If I can't articulate it, I don't take it.
            </p>

            <div className="flex flex-wrap gap-2">
              {platforms.map((p) => (
                <span key={p} className="font-mono text-xs bg-secondary/15 text-foreground border border-secondary/30 px-3 py-1.5 rounded-md">
                  {p}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-3">
            {roles.map((r, i) => (
              <motion.div
                key={r.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-card border border-border rounded-xl p-5 flex items-center gap-3 hover:border-primary/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <r.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground font-semibold">{r.label}</span>
              </motion.div>
            ))}
            <div className="sm:col-span-2 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-5">
              <div className="font-mono text-xs uppercase tracking-widest text-primary mb-2">Built For</div>
              <p className="text-foreground text-sm leading-relaxed">
                Memecoin teams, AI crypto startups, trading platforms, and onchain analytics companies that need someone who understands both <span className="font-semibold">people</span> and <span className="font-semibold">data</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DegenThesis;

import { motion } from "framer-motion";
import { Users, LineChart, Brain, TrendingUp } from "lucide-react";

const pillars = [
  { icon: Users, label: "Community Architect", desc: "Building participation systems that retain." },
  { icon: LineChart, label: "Onchain Analyst", desc: "Reading wallets, flows, and smart money." },
  { icon: Brain, label: "AI-Powered Researcher", desc: "Using AI to compound research speed." },
  { icon: TrendingUp, label: "Trader / Thesis Builder", desc: "Narrative-first conviction trading." },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="container max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-mono text-primary text-sm tracking-widest uppercase">About</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6 leading-tight">
              Not just a community manager. <span className="text-gradient-primary">A project architect.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                I'm a Web3 Community Architect, Blockchain Analyst, Trader, and AI-powered researcher.
                My work spans community growth, project architecture, onchain analysis, narrative discovery, wallet tracking, and trading psychology.
              </p>
              <p>
                Most operators specialize in one lane — community, trading, or analytics.
                <span className="text-foreground font-semibold"> I operate at the intersection of all three.</span>
                I understand communities, narratives, behavior, and how attention flows across markets.
              </p>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-xl p-5 hover:border-primary/40 transition-colors"
              >
                <p.icon className="w-6 h-6 text-primary mb-3" />
                <div className="text-foreground font-bold mb-1">{p.label}</div>
                <div className="text-muted-foreground text-sm">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

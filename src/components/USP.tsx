import { motion } from "framer-motion";
import { Users, LineChart, Brain } from "lucide-react";

const USP = () => {
  return (
    <section className="py-24 px-4 bg-card/30">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">The Edge</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            At the <span className="text-gradient-primary">Intersection</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Most operators pick one lane. I work across all three — and that's where the alpha lives.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 relative">
          {[
            { icon: Users, label: "Community", desc: "Behavior, culture, retention." },
            { icon: LineChart, label: "Analytics", desc: "Wallets, flows, signals." },
            { icon: Brain, label: "Trading", desc: "Narratives, conviction, timing." },
          ].map((x, i) => (
            <motion.div
              key={x.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 text-center"
            >
              <x.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-xl font-bold text-foreground mb-1">{x.label}</div>
              <div className="text-muted-foreground text-sm">{x.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10 text-foreground text-lg md:text-xl font-semibold"
        >
          I understand <span className="text-primary">people</span>, <span className="text-primary">narratives</span>, and how <span className="text-primary">attention flows</span> across markets.
        </motion.p>
      </div>
    </section>
  );
};

export default USP;

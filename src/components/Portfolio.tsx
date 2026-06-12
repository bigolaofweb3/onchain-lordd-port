import { motion } from "framer-motion";
import { ArrowUpRight, Users, Sparkles } from "lucide-react";

const projects = [
  {
    title: "STARKORD",
    role: "Community Manager",
    icon: Sparkles,
    description: "Built and scaled the community from scratch. Designed engagement systems, improved community culture, and created consistent discussions focused on retention over vanity metrics.",
    metrics: ["Built from scratch", "Engagement systems designed", "Retention-first culture"],
    lesson: "A community's strength is measured by participation, not member count.",
  },
  {
    title: "DOGE-1",
    role: "Community Manager",
    icon: Users,
    description: "Built community from 0 to nearly 400 members. Structured onboarding, increased engagement, and encouraged organic participation that strengthened long-term retention.",
    metrics: ["0 → ~400 members", "Structured onboarding", "Organic participation"],
    lesson: "Strong onboarding compounds — every member becomes a future contributor.",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 px-4">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Community Experience</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Built. Scaled. <span className="text-gradient-primary">Delivered.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Real projects, real systems, real retention.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card border border-border rounded-xl p-6 md:p-8 hover:border-primary/40 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <p.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{p.title}</h3>
                    <div className="font-mono text-xs text-primary tracking-wider uppercase">{p.role}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.metrics.map((m) => (
                  <span key={m} className="font-mono text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-md">
                    {m}
                  </span>
                ))}
              </div>
              <div className="border-l-2 border-primary/40 pl-4 italic text-foreground/80 text-sm">
                "{p.lesson}"
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

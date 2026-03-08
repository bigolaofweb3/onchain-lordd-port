import { motion } from "framer-motion";
import { ArrowUpRight, Users, TrendingUp, Shield } from "lucide-react";

const projects = [
  {
    title: "Community Built From Scratch",
    category: "Community Architecture",
    description: "Designed and launched full community infrastructure for a Web3 startup — from zero members to a thriving, self-sustaining ecosystem with structured onboarding, engagement loops, and governance.",
    metrics: ["0 → 5K+ members", "80% retention rate", "Self-moderating culture"],
    icon: Users,
  },
  {
    title: "Top-Tier Project Moderation",
    category: "Moderation & Security",
    description: "Served as lead moderator for established Web3 projects, implementing anti-scam systems, sparking organic conversations, and maintaining community health at scale.",
    metrics: ["99% spam eliminated", "24/7 coverage", "Zero security breaches"],
    icon: Shield,
  },
  {
    title: "Growth Strategy & Scaling",
    category: "Strategic Growth",
    description: "Developed and executed community growth strategies that increased visibility, awareness, and long-term engagement — without relying on fake hype or paid bots.",
    metrics: ["3x organic growth", "Sustainable engagement", "Brand loyalty built"],
    icon: TrendingUp,
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 px-4 bg-card/50">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Track Record</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Built. Scaled. <span className="text-gradient-primary">Delivered.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Real results from real projects. No fluff, no vanity metrics.
          </p>
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-card border border-border rounded-xl p-6 md:p-8 hover:border-primary/40 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="font-mono text-xs text-primary tracking-wider uppercase">{project.category}</span>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground mt-1">{project.title}</h3>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1" />
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="font-mono text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-md"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

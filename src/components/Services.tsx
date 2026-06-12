import { motion } from "framer-motion";
import { Users, Shield, Zap, BookOpen, MessageSquare, Layout, Hammer, Repeat, Boxes } from "lucide-react";

const services = [
  { icon: Hammer, title: "Community Building", description: "Architecting communities from zero with a foundation built to scale." },
  { icon: Boxes, title: "Community Scaling", description: "Sustainable growth strategies — real engagement, not vanity metrics." },
  { icon: Shield, title: "Moderation & Anti-Scam", description: "Hardened moderation systems and bot/scam defense at scale." },
  { icon: Repeat, title: "Retention Systems", description: "Loops, rituals, and rewards that keep members coming back." },
  { icon: Layout, title: "Onboarding Flows", description: "Structured paths that turn lurkers into contributors from day one." },
  { icon: Zap, title: "Engagement Engines", description: "Discussion prompts, events, and incentives that drive real activity." },
  { icon: MessageSquare, title: "Telegram & Discord Ops", description: "End-to-end setup and management of TG + Discord servers." },
  { icon: BookOpen, title: "Project Architecture", description: "Operational structure, roles, and rituals that make projects look pro." },
  { icon: Users, title: "Community Operations", description: "Day-to-day ops, reporting, and culture stewardship." },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const Services = () => {
  return (
    <section id="services" className="py-24 px-4 bg-card/30">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Community Services</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Systems, Not <span className="text-gradient-primary">Shortcuts</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A community's strength is measured by participation, not member count.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-all duration-300 hover:glow-primary"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

import { motion } from "framer-motion";
import { Users, Shield, Zap, BookOpen, MessageSquare, Layout } from "lucide-react";

const services = [
  {
    icon: Layout,
    title: "Onboarding Frameworks",
    description: "Structured systems that turn new members into active, loyal community participants from day one.",
  },
  {
    icon: BookOpen,
    title: "Content & Education Flow",
    description: "Strategic content pipelines that educate, engage, and retain your community members long-term.",
  },
  {
    icon: Zap,
    title: "Engagement Loops",
    description: "Designed feedback loops and incentive structures that keep communities active and growing organically.",
  },
  {
    icon: Shield,
    title: "Anti-Scam Protection",
    description: "Robust security systems to protect your community from scammers, bots, and bad actors.",
  },
  {
    icon: MessageSquare,
    title: "Communication Structure",
    description: "Clear, organized communication channels that reduce noise and amplify meaningful conversations.",
  },
  {
    icon: Users,
    title: "Community Scaling",
    description: "Proven strategies to grow from zero to thousands with sustainable, real engagement — not fake hype.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Services = () => {
  return (
    <section id="services" className="py-24 px-4">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">What I Build</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Systems, Not <span className="text-gradient-primary">Shortcuts</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            I don't just moderate chats. I design the architecture that makes Web3 communities self-sustaining.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={item}
              className="group relative bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-all duration-300 hover:glow-primary"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "ONCHAIN_LORDD didn't just moderate our community — he rebuilt it from the ground up. The systems he put in place are still running smoothly months later.",
    author: "Web3 Project Founder",
    role: "DeFi Protocol",
  },
  {
    quote: "We went from a dead chat to an active, engaged community in weeks. His approach to onboarding and engagement loops is genuinely different from anything we'd tried before.",
    author: "Community Lead",
    role: "NFT Project",
  },
  {
    quote: "The anti-scam systems alone saved us from multiple attacks. But beyond security, the entire community structure he designed made our project feel professional and trustworthy.",
    author: "Project Co-founder",
    role: "GameFi Startup",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 px-4">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Social Proof</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            What They <span className="text-gradient-primary">Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 flex flex-col"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-foreground/90 text-sm leading-relaxed flex-1 mb-6">"{t.quote}"</p>
              <div>
                <div className="text-foreground font-semibold text-sm">{t.author}</div>
                <div className="text-muted-foreground text-xs font-mono">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

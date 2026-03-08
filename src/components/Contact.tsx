import { motion } from "framer-motion";
import { MessageCircle, Mail, Globe, ExternalLink } from "lucide-react";

const links = [
  { icon: MessageCircle, label: "Telegram", href: "https://t.me/Onchain_lordPOW", color: "bg-secondary" },
  { icon: ExternalLink, label: "X (Twitter)", href: "https://x.com/0xOlaOnchain", color: "bg-card" },
  { icon: Globe, label: "Website", href: "https://v0-onchain-lordd.vercel.app/", color: "bg-card" },
  { icon: Mail, label: "Email", href: "mailto:olamideolamzgold118@gmail.com", color: "bg-card" },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 bg-card/50">
      <div className="container max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Ready to Build?</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Let's <span className="text-gradient-primary">Architect</span> Your Community
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            Whether you're starting from zero or fixing a broken foundation, I'm here to build something that lasts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 bg-card border border-border rounded-lg px-5 py-4 hover:border-primary/40 transition-all duration-300 group"
              >
                <link.icon className="w-5 h-5 text-primary" />
                <span className="text-foreground font-medium">{link.label}</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground ml-auto group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

import { motion } from "framer-motion";
import avatar from "@/assets/avatar.png";
import { ExternalLink, MessageCircle } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20">
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative shrink-0"
          >
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-2xl overflow-hidden border-2 border-primary/30 glow-primary-strong">
              <img src={avatar} alt="ONCHAIN OLA" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-primary px-4 py-1.5 rounded-lg">
              <span className="text-primary-foreground font-mono text-sm font-bold">ONLINE</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center lg:text-left flex-1"
          >
            <div className="font-mono text-primary text-xs md:text-sm mb-4 tracking-widest uppercase flex flex-wrap gap-x-3 gap-y-1 justify-center lg:justify-start">
              <span>|| Community Architect ||</span>
              <span>|| Blockchain Analyst ||</span>
              <span>|| Trader ||</span>
              <span>AI Power User</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-5 leading-[0.95] tracking-tight">
              <span className="text-foreground">ONCHAIN</span>
              <br />
              <span className="text-gradient-primary">OLA</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl mb-6 leading-relaxed">
              I help projects understand <span className="text-foreground font-semibold">people</span>.
              I help communities stay alive. I help traders think better.
              I study <span className="text-foreground font-semibold">attention</span>, narratives, and behavior —
              and I document the journey publicly.
            </p>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <a href="#contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                <MessageCircle className="w-4 h-4" />
                Work With Me
              </a>
              <a href="#intelligence" className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-lg font-semibold hover:border-primary/50 transition-colors">
                <ExternalLink className="w-4 h-4" />
                See What I Do
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

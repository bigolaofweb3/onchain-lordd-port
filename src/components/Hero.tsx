import { motion } from "framer-motion";
import avatar from "@/assets/avatar.png";
import { ExternalLink, MessageCircle, Mail, Globe } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />
      
      <div className="container max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-2xl overflow-hidden border-2 border-primary/30 glow-primary-strong animate-pulse-glow">
              <img src={avatar} alt="ONCHAIN_LORDD" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-primary px-4 py-1.5 rounded-lg">
              <span className="text-primary-foreground font-mono text-sm font-bold">ONLINE</span>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center lg:text-left flex-1"
          >
            <div className="font-mono text-primary text-sm mb-3 tracking-widest uppercase">
              Web3 Community Growth Expert
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-[1.05]">
              <span className="text-foreground">ONCHAIN</span>
              <br />
              <span className="text-gradient-primary">_LORDD</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl mb-3 leading-relaxed">
              The <span className="text-foreground font-semibold">Project Architect</span> who builds, structures & scales Web3 communities with a people-first, trust-driven approach.
            </p>
            <p className="text-muted-foreground mb-8 max-w-xl">
              I don't make noise. I build systems that turn struggling projects into thriving ecosystems.
            </p>
            
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="https://t.me/Onchain_lordPOW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                Let's Talk
              </a>
              <a
                href="https://x.com/0xOlaOnchain"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-lg font-semibold hover:border-primary/50 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Follow on X
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

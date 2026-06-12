import { motion } from "framer-motion";

const chains = ["Solana", "Ethereum", "Base", "BSC", "TON", "Hyperliquid"];

const Chains = () => {
  return (
    <section className="py-16 px-4 border-y border-border bg-card/20">
      <div className="container max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="font-mono text-primary text-xs tracking-widest uppercase mb-1">Active On</div>
            <div className="text-foreground text-xl font-bold">Multi-Chain Operator</div>
          </div>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {chains.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="font-mono text-sm bg-card border border-border text-foreground px-4 py-2 rounded-lg hover:border-primary/50 transition-colors"
              >
                {c}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chains;

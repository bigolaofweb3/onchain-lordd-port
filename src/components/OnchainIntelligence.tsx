import { motion } from "framer-motion";
import { Wallet, Fish, TrendingUp, Search, Activity, Users2, Compass, Radar, Network } from "lucide-react";

const capabilities = [
  { icon: Wallet, title: "Wallet Tracking", desc: "Follow the wallets that move markets before headlines do." },
  { icon: Fish, title: "Smart Money Analysis", desc: "Decode where informed capital is rotating and why." },
  { icon: Activity, title: "Whale Monitoring", desc: "Real-time tracking of size flows and accumulation zones." },
  { icon: Compass, title: "Narrative Discovery", desc: "Spot emerging narratives before they hit CT consensus." },
  { icon: Network, title: "Token Flow Analysis", desc: "Map liquidity, exchange flows, and on-chain plumbing." },
  { icon: Users2, title: "Holder Analysis", desc: "Distribution health, concentration risk, conviction signals." },
  { icon: Radar, title: "Early Trend Detection", desc: "Quantitative + behavioral signals for early entries." },
  { icon: Search, title: "Market Sentiment", desc: "Cross-reference onchain action with social sentiment." },
  { icon: TrendingUp, title: "Ecosystem Research", desc: "Deep dives across Solana, EVM, BSC, TON, Hyperliquid." },
];

const OnchainIntelligence = () => {
  return (
    <section id="intelligence" className="py-24 px-4 relative">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Onchain Intelligence</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Insights <span className="text-gradient-primary">Before</span> They're Obvious
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Onchain data tells the truth long before Twitter does. I read the chain so you trade and build with conviction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group bg-card border border-border rounded-xl p-5 hover:border-primary/40 transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <c.icon className="w-5 h-5 text-primary" />
                <h3 className="text-foreground font-bold">{c.title}</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OnchainIntelligence;

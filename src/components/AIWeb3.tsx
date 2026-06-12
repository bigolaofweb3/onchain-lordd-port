import { motion } from "framer-motion";
import { Sparkles, Cpu, FileSearch, BarChart3, MessageCircle, Wand2 } from "lucide-react";

const items = [
  { icon: FileSearch, title: "AI-Assisted Research", desc: "Compounded research speed across docs, threads, and chains." },
  { icon: Cpu, title: "AI Productivity Workflows", desc: "Custom stacks that automate the tedious parts of Web3 ops." },
  { icon: BarChart3, title: "AI Market Research", desc: "LLMs + onchain data to surface high-signal opportunities." },
  { icon: Wand2, title: "AI Content Systems", desc: "Pipelines for threads, recaps, and community content at scale." },
  { icon: Sparkles, title: "AI Data Interpretation", desc: "Turning raw wallet + token data into clean, actionable insight." },
  { icon: MessageCircle, title: "AI-Assisted Community Growth", desc: "Smart automations that respect culture and amplify it." },
];

const AIWeb3 = () => {
  return (
    <section id="ai" className="py-24 px-4 bg-card/30">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">AI + Web3</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Leverage, Not <span className="text-gradient-primary">Hype</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            AI is a force multiplier when paired with judgment. I use it to research faster, decide sharper, and ship more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-all"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <it.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-foreground font-bold mb-2">{it.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIWeb3;

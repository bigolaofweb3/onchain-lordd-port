import { useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, MessageSquare } from "lucide-react";

const posts = [
  "2062388995544265194",
  "2046252914637705405",
  "2048078415899586968",
  "2056427215772881008",
  "2053922441416646703",
];

const topics = [
  "Trading",
  "Market Psychology",
  "Degen Trading",
  "Onchain Research",
  "Community Building",
  "Web3 Growth",
];

const RecentWork = () => {
  useEffect(() => {
    const id = "twitter-wjs";
    if (document.getElementById(id)) {
      // @ts-expect-error twttr global
      window.twttr?.widgets?.load();
      return;
    }
    const s = document.createElement("script");
    s.id = id;
    s.src = "https://platform.twitter.com/widgets.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <section id="recent-work" className="py-24 px-4 bg-card/30">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Proof of Work</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Recent Work & <span className="text-gradient-primary">Thoughts</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
            Public research, market observations, and thought leadership — straight from my feed.
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {topics.map((t) => (
              <span key={t} className="font-mono text-xs bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-md">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((id, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card border border-border rounded-xl p-4 hover:border-primary/40 transition-colors"
            >
              <blockquote className="twitter-tweet" data-theme="dark" data-dnt="true">
                <a href={`https://twitter.com/onchainola/status/${id}`}>Loading post…</a>
              </blockquote>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://x.com/0xOlaOnchain"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            <ExternalLink className="w-4 h-4" />
            Follow on X
          </a>
          <a
            href="https://t.me/Onchain_lordPOW"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-lg font-semibold hover:border-primary/50 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            View POW Channel
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default RecentWork;

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const Philosophy = () => {
  return (
    <section className="py-20 md:py-28 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="container max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Quote className="w-12 h-12 text-primary/40 mx-auto mb-6" />
          <p className="text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.2] tracking-tight text-foreground">
            "The moment you can no longer explain
            <span className="text-gradient-primary"> why you entered a trade</span>,
            you're probably gambling rather than trading."
          </p>
          <div className="mt-8 font-mono text-sm tracking-widest text-muted-foreground uppercase">
            — Core Philosophy
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Philosophy;

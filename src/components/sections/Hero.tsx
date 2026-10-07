import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.7, 0.1, 1] }}
        className="sheet z-10 max-w-5xl w-full"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="font-sans text-sm mb-8 text-muted-foreground"
        >
          {">"} LOHITH G
        </motion.p>

        <motion.h1
          className="text-6xl md:text-8xl lg:text-[85px] font-heading leading-[0.9] uppercase mb-8 flex flex-col h-display"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0 },
            }}
            className="block lg:w-[670px]"
          >
            BUILDER<span className="text-amber-primary">.</span>
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0 },
            }}
            className="block"
          >
            INVESTOR<span className="text-amber-primary">.</span>
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0 },
            }}
            className="block"
          >
            DREAMER<span className="text-amber-primary">.</span>
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 font-sans leading-relaxed"
        >
          I'm Lohith G an 18-year-old CS student who builds real things
          with AI, ships fast, and figures out the rest later.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 items-start"
        >
          <Button size="lg" className="stamp h-auto" asChild>
            <a href="#projects">View My Work at</a>
          </Button>
          <Button size="lg" variant="outline" className="stamp h-auto" asChild>
            <a href="https://lohva.in" target="_blank">
              lohva.in
            </a>
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}

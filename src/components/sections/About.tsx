import { motion } from "motion/react";
import TerminalCard from "@/components/ui/TerminalCard";

export default function About() {
  return (
    <section id="about" className="paper-section">
      <aside className="paper-rail">
        <span className="paper-label">// ABOUT</span>
      </aside>
      <div className="paper-body grid lg:grid-cols-[minmax(0,1fr)_minmax(280px,460px)] gap-12 items-start">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading mb-6 h-display">
              Hey, I'm Lohith<span className="text-amber-primary">.</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground font-sans leading-relaxed">
              <p>
                Eighteen. Second-year B.E. CSE at KCT, Coimbatore.
                I build things that solve my own problems first.
              </p>
              <p>
                Started with a car racing game in the terminal.
                Now I'm running WhatsApp bots, food ordering apps,
                and a personal AI assistant called Cyrus.
              </p>
              <p>
                I don't wait to know everything before I start.
                I <span className="text-amber-primary font-bold">vibe-code</span>.
                I ship. I learn on the way.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="w-full max-w-xl">
          <TerminalCard
            title="lohith.exe"
            lines={[
              "$ lohith --info",
              "",
              "Name     : Lohith",
              "Age      : 18",
              "OS       : Windows 11 (ASUS F16)",
              "Location : Coimbatore, Tamil Nadu",
              "Status   : Building",
              "College  : B.E. CSE, 2nd Year",
              "GitHub   : @Lohith848",
              "Domain   : lohva.in",
              "",
              "> currently_learning: Everything Possible",
              "> open_to: Freelance + Collab"
            ]}
          />
        </div>
      </div>
    </section>
  );
}

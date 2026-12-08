import { motion } from "motion/react";
import { Cpu, Zap, Box, MessageSquare, Terminal, Eye } from "lucide-react";

interface Tool {
  name: string;
  role: string;
  desc: string;
  icon: any;
}

const tools: Tool[] = [
  {
    name: "Claude",
    role: "Architecture",
    desc: "Designs systems, reviews code, and helps shape ideas before they're built.",
    icon: MessageSquare,
  },
  {
    name: "Cursor",
    role: "Development",
    desc: "Where every project comes to life—from the first component to production.",
    icon: Terminal,
  },
  {
    name: "ChatGPT",
    role: "Research",
    desc: "Explores ideas, explains concepts, debugs problems, and accelerates learning.",
    icon: Box,
  },
  {
    name: "Groq",
    role: "Speed",
    desc: "Ultra-fast inference powering AI assistants, automation, and rapid iteration.",
    icon: Zap,
  },
  {
    name: "Ollama",
    role: "Local AI",
    desc: "Runs open-source models offline for privacy, experimentation, and custom workflows.",
    icon: Cpu,
  },
  {
    name: "Gemini",
    role: "Vision",
    desc: "Analyzes images, understands visual context, and assists creative workflows.",
    icon: Eye,
  },
];

export default function AIToolsBelt() {
  return (
    <section className="paper-section overflow-hidden">
      <aside className="paper-rail">
        <span className="paper-label">// TOOLBELT</span>
      </aside>
      {/* min-w-0 stops the card row from stretching this column */}
      <div className="paper-body min-w-0 w-full">
        <h2 className="text-4xl md:text-5xl font-heading mb-6 h-display">
          The AI Arsenal<span className="text-amber-primary">.</span>
        </h2>
        <p className="max-w-2xl text-muted-foreground leading-relaxed mb-12">
          AI doesn't replace how I think—it expands how I build.
          Each tool has a specific role in my workflow, from architecture
          and coding to research, automation, and rapid experimentation.
        </p>

        <div className="relative">
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 snap-x">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-[85%] sm:w-80 snap-center"
              >
                <div className="sheet h-full group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 border border-border text-amber-primary">
                      <tool.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-widest opacity-40">
                      {">"} tool: {tool.name.toLowerCase()}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold mb-2 relative z-20">
                    {tool.name}
                  </h3>
                  <p className="text-amber-primary font-accent text-xs uppercase tracking-widest font-bold mb-4 relative z-20">
                    {tool.role}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed relative z-20">
                    {tool.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

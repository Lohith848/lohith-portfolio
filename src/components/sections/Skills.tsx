import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "HTML/CSS", "Arduino C++"],
  },
  {
    title: "Frontend",
    skills: ["Next.js 14", "React", "Tailwind CSS", "Framer Motion", "shadcn/ui"],
  },
  {
    title: "Backend & DB",
    skills: ["Supabase", "PostgreSQL", "REST APIs", "OAuth 2.0"],
  },
  {
    title: "AI & Automation",
    skills: ["Claude API", "Groq API", "Ollama", "Baileys", "WhatsApp Bots"],
  },
  {
    title: "Dev Tools",
    skills: ["Cursor IDE", "Git / GitHub", "Vercel", "VS Code", "Arduino IDE"],
  },
  {
    title: "Creative",
    skills: ["Blender 5.0", "bpy scripting", "NPR rendering", "Figma"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="paper-section">
      <aside className="paper-rail">
        <span className="paper-label">// STACK</span>
      </aside>
      <div className="paper-body">
        <h2 className="text-4xl md:text-5xl font-heading mb-12 h-display">
          Technical Toolkit<span className="text-amber-primary">.</span>
        </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <TooltipProvider>
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="sheet h-full group">
                <h3 className="font-heading text-xl mb-6 flex items-center gap-3">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2 relative z-20">
                  {category.skills.map((skill) => (
                    <Tooltip key={skill}>
                      <TooltipTrigger asChild>
                        <Badge
                          variant="secondary"
                          className="bg-transparent border border-border hover:border-amber-primary hover:text-amber-primary transition-all duration-300 rounded-none px-3 py-1 text-sm font-mono cursor-default"
                        >
                          {skill}
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent className="bg-foreground text-background border-none rounded-none">
                        <p className="text-xs uppercase tracking-widest font-bold">
                          Vibe Level: Expert
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </TooltipProvider>
      </div>
      </div>
    </section>
  );
}

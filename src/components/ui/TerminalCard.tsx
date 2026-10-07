import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface TerminalCardProps {
  title: string;
  lines: string[];
  className?: string;
}

export default function TerminalCard({ title, lines, className }: TerminalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={cn(
        "sheet overflow-hidden font-mono text-sm",
        className
      )}
    >
      {/* Header */}
      <div className="px-0 pb-4 border-b border-border flex justify-between items-center">
        <div className="text-amber-primary">///</div>
        <span className="text-[10px] uppercase tracking-widest opacity-50 font-bold">
          {title}
        </span>
      </div>

      {/* Body */}
      <div className="pt-6 space-y-1">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="flex gap-3"
          >
            {line.startsWith(">") ? (
              <span className="text-amber-primary shrink-0">&gt;</span>
            ) : line.startsWith("$") ? (
              <span className="text-amber-primary shrink-0">$</span>
            ) : null}
            <span
              className={cn(
                "whitespace-pre-wrap break-all",
                line.startsWith("$") ? "text-foreground font-bold" : "text-muted-foreground"
              )}
            >
              {line.startsWith(">") || line.startsWith("$") ? line.slice(1).trim() : line}
            </span>
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-2 h-4 bg-amber-primary ml-1 align-middle"
        />
      </div>
    </motion.div>
  );
}

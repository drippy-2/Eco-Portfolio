import { Terminal, Cpu, Code2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-6 mb-8">
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                <Terminal className="w-6 h-6 text-primary" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Compile</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 bg-accent/5 rounded-xl border border-accent/10">
                <Code2 className="w-6 h-6 text-accent" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Build</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                <Cpu className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Scale</span>
            </div>
          </div>

          <div className="font-mono text-sm mb-6 p-4 rounded-xl bg-white/5 border border-white/10 max-w-lg">
            <div className="flex items-center gap-2 text-primary mb-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>System.ready()</span>
            </div>
            <p className="text-muted-foreground">
              "Sustainability is not a feature, it's a fundamental architectural requirement."
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs font-mono text-muted-foreground border-t border-white/5 pt-8 w-full">
            <p>&copy; {new Date().getFullYear()} Samuel Thuku Kamweru</p>
            <div className="flex gap-4">
              <span>v1.0.0-carbon-neutral</span>
              <span className="text-primary/50">#SustainableAI</span>
            </div>
            <p>Built with <span className="text-primary">React</span>, <span className="text-accent">Tailwind</span> & <span className="text-blue-400">Geek Spirit</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
}

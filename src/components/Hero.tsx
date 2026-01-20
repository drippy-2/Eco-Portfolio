import { motion } from "framer-motion";
import { ArrowRight, Download, Terminal, Code2, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new opportunities
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              Building <span className="text-gradient">Sustainable</span> <br />
              Digital Solutions
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Hi, I'm <span className="text-white font-semibold">Samuel Thuku Kamweru</span>.
              A Software Engineer passionate about scaling AI technologies without scaling carbon footprints.
              Specializing in Full-Stack development and Cloud infrastructure.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full px-8 text-base h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all" asChild>
                <a href="#projects">
                  View Projects <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 text-base h-12 border-primary/20 hover:bg-primary/5 hover:text-primary hover:border-primary/50 transition-all" asChild>
                <a href="/images/T_Engineering_Resume__1768221843226.pdf" target="_blank" rel="noopener noreferrer">
                  Download CV <Download className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              {/* Abstract decorative elements around image */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-white/10"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-dotted border-primary/20"
              />
              
              {/* Profile Image Container */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-primary/20 shadow-2xl shadow-primary/10 bg-secondary">
                <img 
                  src="/images/profile.jpg"
                  alt="Samuel Thuku Kamweru"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Tech Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 bg-secondary border border-white/10 p-3 rounded-2xl shadow-xl backdrop-blur-sm"
              >
                <Terminal className="w-6 h-6 text-primary" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-10 bg-secondary border border-white/10 p-3 rounded-2xl shadow-xl backdrop-blur-sm"
              >
                <Code2 className="w-6 h-6 text-accent" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-10 right-20 bg-secondary border border-white/10 p-3 rounded-2xl shadow-xl backdrop-blur-sm"
              >
                <Cpu className="w-6 h-6 text-blue-400" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

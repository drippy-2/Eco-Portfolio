import { motion } from "framer-motion";
import { Mail, MapPin, Linkedin, Github, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Let's build something <span className="text-gradient">extraordinary</span></h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <motion.a 
              href="mailto:samuelthukukamweru@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center gap-4 text-center p-8 rounded-2xl glass-card hover:border-primary/30 transition-all group"
            >
              <div className="bg-primary/10 p-4 rounded-xl text-primary group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1">Primary Email</p>
                <p className="text-sm text-muted-foreground break-all">samuelthukukamweru@gmail.com</p>
              </div>
            </motion.a>

            <motion.a 
              href="mailto:kamwerusamuel9@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center gap-4 text-center p-8 rounded-2xl glass-card hover:border-primary/30 transition-all group"
            >
              <div className="bg-primary/10 p-4 rounded-xl text-primary group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1">Secondary Email</p>
                <p className="text-sm text-muted-foreground break-all">kamwerusamuel9@gmail.com</p>
              </div>
            </motion.a>

            <motion.a 
              href="tel:+254701789876"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center gap-4 text-center p-8 rounded-2xl glass-card hover:border-primary/30 transition-all group"
            >
              <div className="bg-primary/10 p-4 rounded-xl text-primary group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1">Phone Number</p>
                <p className="text-sm text-muted-foreground">+254 701 789 876</p>
              </div>
            </motion.a>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button variant="outline" className="gap-3 h-12 px-8 rounded-full" asChild>
              <a href="https://github.com/drippy-2" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" /> GitHub
              </a>
            </Button>
            <Button variant="outline" className="gap-3 h-12 px-8 rounded-full" asChild>
              <a href="https://www.linkedin.com/in/samuel-kamweru-63b11526b" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

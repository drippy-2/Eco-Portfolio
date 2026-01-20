import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      
      <main>
        <Hero />
        
        {/* Featured Project Section */}
        <section id="projects" className="py-24 relative">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Featured <span className="text-gradient">Work</span></h2>
              <p className="text-muted-foreground max-w-2xl">
                Highlighting projects that make a real-world impact through sustainable technology and user-centric design.
              </p>
            </motion.div>

            <div className="space-y-12">
              <ProjectCard
                title="OpenScaleAI"
                description="A Carbon-Neutral AI Platform that helps build powerful AI systems with 70% less energy consumption. Features real-time carbon tracking, optimization algorithms, and a sleek dashboard for monitoring impact."
                tags={["React", "Carbon Tracking", "AI Integration", "Tailwind", "Charts"]}
                imageUrl="/images/openscale1.jpg"
                liveUrl="https://openscaleai.netlify.app/"
                featured={true}
              />
              
              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <ProjectCard
                  title="Graffiti-Market"
                  description="E-commerce Platform tailored for urban art, featuring role-based access control, secure PayPal payments integration, and inventory management."
                  tags={["React", "Flask", "PostgreSQL", "PayPal"]}
                  imageUrl="/images/graffiti.jpg"
                  githubUrl="https://github.com/drippy-2"
                />
                
                <ProjectCard
                  title="HoodRuns"
                  description="Hyper-local neighborhood delivery platform with real-time order tracking, courier assignment algorithms, and vendor dashboard."
                  tags={["React", "Flask", "Real-time Maps", "Geolocation"]}
                  imageUrl="/images/openscale2.jpg"
                  githubUrl="https://github.com/drippy-2"
                />
              </div>
            </div>
          </div>
        </section>

        <Skills />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

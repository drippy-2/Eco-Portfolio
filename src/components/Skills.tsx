import { motion } from "framer-motion";

const skills = [
  { category: "Languages", items: ["Python", "JavaScript", "TypeScript", "C", "SQL"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { category: "Backend", items: ["Node.js", "Express", "Flask", "Django", "REST APIs"] },
  { category: "Database", items: ["PostgreSQL", "MongoDB", "MySQL"] },
  { category: "DevOps & Tools", items: ["Docker", "Git", "Linux", "Cloud (VPS)", "CI/CD"] },
  { category: "AI & Data", items: ["Machine Learning", "Data Analysis", "Pandas", "NumPy"] },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Technical <span className="text-gradient">Arsenal</span></h2>
          <p className="text-muted-foreground">
            A comprehensive toolkit for building scalable, high-performance applications from the ground up.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary/20 transition-all duration-300"
            >
              <h3 className="text-xl font-display font-bold mb-4 text-primary">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1.5 text-sm rounded-lg bg-background/50 border border-white/5 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

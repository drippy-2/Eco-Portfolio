import { motion } from "framer-motion";
import { Calendar, Briefcase } from "lucide-react";

const education = {
  degree: "BSc Software Engineering",
  school: "University of Eastern Africa, Baraton",
  period: "Aug 2019 - Aug 2025",
  desc: "Focused on Software Architecture, System Design, and Algorithms."
};

const experience = [
  {
    role: "CEO & Founder",
    company: "DrippyLab",
    period: "Oct 2025 - Present",
    desc: "Where automation comes to reality. Leading the development of scalable AI solutions that solve real-world efficiency challenges, such as OpenScaleAI—a flagship platform that reduces AI energy consumption by 70%.",
    tags: ["Leadership", "AI Strategy", "Product Design", "Automation"]
  },
  {
    role: "Software Engineer",
    company: "shipd.ai",
    period: "Jul 2025 - Oct 2025",
    desc: "Designed logistics/optimization problem sets, collaborated on ML models for shipping, and developed automated test cases for robust deployment.",
    tags: ["Machine Learning", "Optimization", "Testing"]
  },
  {
    role: "ICT Consultant (Intern)",
    company: "National Youth Service",
    period: "May 2023 - Aug 2023",
    desc: "Systems development, technical support, inventory management, and network configuration assistance.",
    tags: ["System Admin", "Support", "Networking"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education Column */}
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-10 flex items-center gap-3"
            >
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Briefcase className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-display font-bold">Education</h2>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl border-l-4 border-l-primary relative"
            >
              <span className="absolute top-8 right-8 text-xs font-mono text-muted-foreground flex items-center gap-1 bg-background/50 px-2 py-1 rounded">
                <Calendar className="w-3 h-3" /> {education.period}
              </span>
              <h3 className="text-xl font-bold text-foreground mb-1">{education.degree}</h3>
              <p className="text-primary font-medium mb-4">{education.school}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{education.desc}</p>
            </motion.div>
          </div>

          {/* Work Experience Column */}
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-10 flex items-center gap-3"
            >
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Briefcase className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-display font-bold">Experience</h2>
            </motion.div>

            <div className="space-y-6">
              {experience.map((job, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-8 rounded-2xl border-l-4 border-l-secondary relative hover:border-l-primary transition-all group"
                >
                  <span className="absolute top-8 right-8 text-xs font-mono text-muted-foreground flex items-center gap-1 bg-background/50 px-2 py-1 rounded">
                    <Calendar className="w-3 h-3" /> {job.period}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mb-1">{job.role}</h3>
                  <p className="text-primary font-medium mb-4">{job.company}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{job.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map(tag => (
                      <span key={tag} className="text-xs text-primary/70 bg-primary/5 px-2 py-1 rounded border border-primary/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

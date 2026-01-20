import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export function ProjectCard({ title, description, tags, imageUrl, liveUrl, githubUrl, featured = false }: ProjectProps) {
  if (featured) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-3xl overflow-hidden hover-glow"
      >
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 w-fit border border-primary/20">
              Featured Project
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">{title}</h3>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm font-mono text-primary/80">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4 mt-auto">
              {liveUrl && (
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                    View Live <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              )}
              {githubUrl && (
                <Button variant="outline" className="border-white/10 hover:bg-white/5" asChild>
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    Source Code <Github className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
          <div className="relative h-full min-h-[300px] lg:min-h-[400px] bg-secondary/50 overflow-hidden group">
            <img 
              src={imageUrl} 
              alt={title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent lg:bg-gradient-to-l" />
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl overflow-hidden flex flex-col h-full hover:border-primary/30 transition-all duration-300 group"
    >
      <div className="relative h-48 bg-secondary/50 overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary to-background">
            <Github className="w-12 h-12 text-white/10" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs font-mono text-primary/70 bg-primary/5 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary flex items-center gap-1">
              Live Demo <ArrowRight className="w-3 h-3" />
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors ml-auto">
              <Github className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

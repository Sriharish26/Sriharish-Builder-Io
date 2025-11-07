import { ContentSection } from "./ContentSection";
import { User, Linkedin, Twitter, Github, Mail } from "lucide-react";

export const InstructorSection = () => {
  return (
    <ContentSection
      id="instructor"
      icon={<User className="w-4 h-4 md:w-5 md:h-5 text-white" />}
      badge="Learn from the Best"
      title="Your Instructor"
    >
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
        <div className="flex-shrink-0">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-primary to-accent p-1">
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
              <User className="w-16 h-16 md:w-20 md:h-20 text-primary" />
            </div>
          </div>
        </div>
        
        <div className="flex-1 space-y-4 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Dr. Sarah Johnson</h3>
            <p className="text-primary font-medium">Senior Python Developer & ML Expert</p>
          </div>
          
          <div className="space-y-3 text-muted-foreground">
            <p>
              With over 12 years of experience in software development and data science, Dr. Sarah has
              taught Python to thousands of students worldwide through interactive live sessions.
            </p>
            <p>
              She has worked with leading tech companies including Google and Microsoft, and holds a
              Ph.D. in Computer Science from MIT. Her teaching approach focuses on practical, real-world
              applications that help students build confidence quickly.
            </p>
          </div>
          
          <div className="flex gap-4 justify-center md:justify-start pt-2">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-primary" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5 text-primary" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-primary" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-primary" />
            </a>
          </div>
        </div>
      </div>
    </ContentSection>
  );
};

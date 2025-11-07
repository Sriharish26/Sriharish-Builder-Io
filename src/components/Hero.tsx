import { BarChart3, Video, Code, Award } from "lucide-react";

const highlights = [
  { icon: BarChart3, label: "Beginner to Pro" },
  { icon: Video, label: "Interactive Live Sessions" },
  { icon: Code, label: "Hands-on Exercises" },
  { icon: Award, label: "Certificate of Completion" },
];

export const Hero = () => {
  return (
    <section className="min-h-[calc(100vh-3.5rem)] md:min-h-[calc(100vh-4rem)] flex items-center px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="space-y-4 md:space-y-6">
          <p className="text-primary text-sm md:text-base lg:text-lg font-medium">A Course You'll Actually Finish</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
            The Complete Python Programming Course – From Beginner to Pro
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Everything you need to program in Python in one course (includes 3 real-world projects)
          </p>
          <div className="space-y-3">
            <button className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary to-accent rounded-lg font-semibold text-primary-foreground hover:opacity-90 transition-opacity shadow-lg">
              Enroll Now
            </button>
            <p className="text-sm md:text-base text-primary font-medium animate-pulse">
              🎉 New Batch is starting Soon
            </p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8 space-y-3 md:space-y-4">
          {highlights.map((item) => (
            <div key={item.label} className="flex items-center gap-3 md:gap-4">
              <item.icon className="w-5 h-5 md:w-6 md:h-6 text-primary flex-shrink-0" />
              <span className="text-sm md:text-base text-foreground font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

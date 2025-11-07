import { Book, Lightbulb, Laptop, List, Users, HelpCircle, Star, Gift } from "lucide-react";

const navItems = [
  { icon: Book, label: "About the Course", href: "#about" },
  { icon: Lightbulb, label: "What You'll Learn", href: "#learn" },
  { icon: Laptop, label: "What You'll Build", href: "#build" },
  { icon: List, label: "Curriculum", href: "#curriculum" },
  { icon: Users, label: "Target Audience", href: "#audience" },
  { icon: HelpCircle, label: "Prerequisites", href: "#prerequisites" },
  { icon: Star, label: "Your Instructor", href: "#instructor" },
  { icon: Gift, label: "Exclusive Bonus", href: "#bonus" },
];

export const Sidebar = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside className="sticky top-20 h-fit bg-card border border-border rounded-xl p-4 md:p-6">
      <nav className="space-y-1.5 md:space-y-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => scrollToSection(item.href)}
            className="flex items-center gap-2 md:gap-3 w-full px-3 md:px-4 py-2 md:py-3 rounded-lg text-foreground hover:bg-accent/10 hover:text-primary transition-colors group"
          >
            <item.icon className="w-4 h-4 md:w-5 md:h-5 opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0" />
            <span className="text-xs md:text-sm font-medium text-left">{item.label}</span>
          </button>
        ))}
      </nav>

      <button className="mt-4 md:mt-6 w-full px-4 md:px-6 py-2 md:py-3 text-sm md:text-base bg-gradient-to-r from-primary to-accent rounded-lg font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
        Enroll Now
      </button>
    </aside>
  );
};

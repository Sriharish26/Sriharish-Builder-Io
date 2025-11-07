import { ReactNode } from "react";

interface ContentSectionProps {
  id: string;
  icon: ReactNode;
  badge: string;
  title: string;
  children: ReactNode;
}

export const ContentSection = ({ id, icon, badge, title, children }: ContentSectionProps) => {
  return (
    <section id={id} className="py-8 md:py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center mb-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            {icon}
          </div>
        </div>
        <p className="text-primary text-center text-xs md:text-sm font-medium mb-2">{badge}</p>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-center mb-4 md:mb-6">{title}</h2>
        <div className="bg-card border border-border rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </div>
    </section>
  );
};

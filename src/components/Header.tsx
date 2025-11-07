import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export const Header = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 md:h-16 items-center justify-between px-4 md:px-6 lg:px-8 max-w-full">
        <div className="flex items-center">
          <img src="/src/assets/logo.png" alt="Arkfa Technologies" className="h-8 md:h-10" />
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-accent/10 transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 md:h-5 md:w-5" />
            ) : (
              <Moon className="h-4 w-4 md:h-5 md:w-5" />
            )}
          </button>
          <button className="px-4 py-1.5 md:px-6 md:py-2 bg-gradient-to-r from-primary to-accent rounded-lg font-semibold text-sm md:text-base text-primary-foreground hover:opacity-90 transition-opacity">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

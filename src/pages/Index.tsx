import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Hero } from "@/components/Hero";
import { ContentSection } from "@/components/ContentSection";
import { CourseCarousel } from "@/components/CourseCarousel";
import { InstructorSection } from "@/components/InstructorSection";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, Lightbulb, Laptop, List, Users, HelpCircle as Question } from "lucide-react";
import { Check } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <EnquiryForm />
      
      <main>
        <Hero />

        <div className="border-t border-border">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
            <div className="grid lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr] gap-6 lg:gap-8">
              <div className="hidden lg:block">
                <Sidebar />
              </div>
              
              <div className="space-y-0 min-w-0">
          <ContentSection
                  id="about"
                  icon={<HelpCircle className="w-4 h-4 md:w-5 md:h-5 text-white" />}
            badge="Made with 💜"
            title="About the Course"
          >
            <div className="space-y-6 text-muted-foreground">
              <p>
                If you're looking for a complete Python programming course that takes you from
                beginner to pro, this is it. Whether you want to learn Python to automate tasks,
                build web apps, explore machine learning, or just write better code — this online
                Python class is designed to get you there.
              </p>
              <p className="italic text-foreground font-medium">
                Complete Python Mastery is your step-by-step guide to becoming a confident
                Python developer. It's not just a Python course for beginners — it's a deep,
                project-based curriculum that covers real-world tools and use cases.
              </p>
              <p>
                We'll start with the basics and move quickly to the fun stuff: working with APIs,
                building web apps with Django, and even exploring machine learning. Along the
                way, you'll be automating boring tasks, processing all kinds of files, and building
                tools like command-line utilities and web scrapers.
              </p>
            </div>
          </ContentSection>

          <ContentSection
                  id="learn"
                  icon={<Lightbulb className="w-4 h-4 md:w-5 md:h-5 text-white" />}
            badge="Highly Practical"
            title="What You'll Learn"
          >
            <ul className="space-y-4">
              {[
                "Write Python code with confidence",
                "Use Python in machine learning and data science projects",
                "Learn the basics of building websites with Python and Django",
                "Automate boring, repetitive tasks",
                "Build command-line utilities",
                "Build web scraping tools",
                "Process CSV, JSON, Excel spreadsheets, PDFs, ZIP files, etc",
                "Send emails and text messages",
                "Automate UI testing with Selenium",
                "Call backend APIs",
                "Apply object-oriented programming principles",
                "Use 3rd-party Python packages and publish your own",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </ContentSection>

          <ContentSection
                  id="build"
                  icon={<Laptop className="w-4 h-4 md:w-5 md:h-5 text-white" />}
            badge="Learn by Doing"
            title="What You'll Build"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Grocery Store Website:</h3>
                <p className="text-muted-foreground">
                  In this project, we'll create a website for an imaginary grocery store using Python
                  and Django. You'll build features like a shopping cart, order placement, and an admin
                  interface for managing orders.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Music Recommendation System:</h3>
                <p className="text-muted-foreground">
                  Together, we'll develop a machine learning model that predicts music preferences
                  based on user profiles, just like how YouTube recommends videos based on your history.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Data Automation Tool:</h3>
                <p className="text-muted-foreground">
                  This project will teach you to build an automation tool to process thousands of
                  spreadsheets, transform data, and generate summaries in seconds—saving valuable time
                  with Python.
                </p>
              </div>
            </div>
          </ContentSection>

          <ContentSection
                  id="curriculum"
                  icon={<List className="w-4 h-4 md:w-5 md:h-5 text-white" />}
            badge="A Perfectly Structured Course"
            title="Course Content"
          >
            <div className="mb-6 text-center text-muted-foreground">
              12 Hours · 13 Sections · 200 Lessons
            </div>
            <Accordion type="single" collapsible className="space-y-2">
              {[
                { 
                  title: "Getting Started", 
                  duration: "33m",
                  lessons: ["Installing Python", "Setting up VS Code", "Your First Python Program", "Python REPL", "How Python Code is Executed"]
                },
                { 
                  title: "Primitive Types", 
                  duration: "35m",
                  lessons: ["Variables", "Strings", "Numbers", "Boolean Values", "Type Conversion"]
                },
                { 
                  title: "Control Flow", 
                  duration: "39m",
                  lessons: ["If Statements", "While Loops", "For Loops", "Break and Continue", "Nested Loops"]
                },
                { 
                  title: "Functions", 
                  duration: "41m",
                  lessons: ["Defining Functions", "Parameters and Arguments", "Return Values", "Keyword Arguments", "Lambda Functions"]
                },
                { 
                  title: "Data Structures", 
                  duration: "1h",
                  lessons: ["Lists", "Tuples", "Sets", "Dictionaries", "List Comprehensions", "Generator Expressions"]
                },
                { 
                  title: "Exceptions", 
                  duration: "22m",
                  lessons: ["Handling Exceptions", "Raising Exceptions", "The Finally Clause", "Custom Exceptions"]
                },
                { 
                  title: "Classes", 
                  duration: "48m",
                  lessons: ["Creating Classes", "Constructors", "Class vs Instance Attributes", "Inheritance", "Magic Methods"]
                },
                { 
                  title: "Modules", 
                  duration: "31m",
                  lessons: ["Creating Modules", "Importing Modules", "Packages", "The __name__ Variable"]
                },
                { 
                  title: "Python Standard Library", 
                  duration: "52m",
                  lessons: ["Working with Files", "SQLite Database", "Date and Time", "Random Numbers", "Regular Expressions"]
                },
                { 
                  title: "Python Package Index", 
                  duration: "28m",
                  lessons: ["Installing pip", "Virtual Environments", "Installing Packages", "Publishing Packages"]
                },
                { 
                  title: "Popular Python Packages", 
                  duration: "1h 15m",
                  lessons: ["Web Scraping with BeautifulSoup", "Excel Automation with openpyxl", "PDF Processing with PyPDF2", "Sending Emails", "Browser Automation with Selenium"]
                },
                { 
                  title: "Building Web Applications with Django", 
                  duration: "2h 30m",
                  lessons: ["Django Setup", "Models and Migrations", "Admin Interface", "URLs and Views", "Templates", "Forms", "Deployment"]
                },
                { 
                  title: "Machine Learning with Python", 
                  duration: "1h 45m",
                  lessons: ["Introduction to ML", "Data Preprocessing", "Linear Regression", "Decision Trees", "Neural Networks", "Model Evaluation"]
                },
              ].map((section, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-4">
                  <AccordionTrigger className="text-foreground hover:no-underline">
                    <span className="font-semibold">{section.title} ({section.duration})</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    <ul className="space-y-2 mt-2">
                      {section.lessons.map((lesson, lessonIndex) => (
                        <li key={lessonIndex} className="flex items-start gap-2">
                          <span className="text-primary mt-1">▸</span>
                          <span>{lesson}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ContentSection>

          <ContentSection
                  id="audience"
                  icon={<Users className="w-4 h-4 md:w-5 md:h-5 text-white" />}
            badge="Target Student"
            title="Who Is This For?"
          >
            <ul className="space-y-4">
              {[
                "Anyone who wants to learn programming for the first time",
                "College students who want to better understand Python",
                "Anyone who wants to automate repetitive tasks with Python",
                "Anyone pursuing a career in AI, data science or web development",
                "Python developers who want to brush up on their Python skills",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </ContentSection>

          <ContentSection
                  id="prerequisites"
                  icon={<Question className="w-4 h-4 md:w-5 md:h-5 text-white" />}
            badge="A Complete Beginner-Friendly Course"
            title="No Prior Knowledge Needed"
          >
            <p className="text-muted-foreground text-center">
              This course assumes you know nothing about Python or any other programming languages.
              Go from complete beginner to expert, with plenty of hands-on exercises along the way.
            </p>
          </ContentSection>

          <InstructorSection />
              </div>
            </div>
          </div>
        </div>

        <CourseCarousel />

        <footer className="border-t border-border py-8 text-center text-muted-foreground">
          <p>© 2025 Arkfa Technologies. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;

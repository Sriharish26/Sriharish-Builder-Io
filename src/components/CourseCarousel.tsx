import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Clock, BookOpen, TrendingUp } from "lucide-react";

const courses = [
  {
    title: "Advanced JavaScript Mastery",
    description: "Deep dive into modern JavaScript, ES6+, and async programming",
    duration: "18 hours",
    lessons: 250,
    level: "Intermediate to Advanced",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop",
    fullDescription: "Master advanced JavaScript concepts including ES6+ features, async/await, promises, closures, and functional programming. Build real-world applications with modern JavaScript frameworks and tools.",
  },
  {
    title: "Full Stack Web Development",
    description: "Build complete web applications with React, Node.js, and MongoDB",
    duration: "32 hours",
    lessons: 400,
    level: "Beginner to Advanced",
    image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=400&h=250&fit=crop",
    fullDescription: "Learn to build complete full-stack applications from scratch. Master both frontend and backend development with React, Node.js, Express, and MongoDB. Deploy production-ready applications.",
  },
  {
    title: "Machine Learning with Python",
    description: "Learn ML algorithms, data science, and AI fundamentals",
    duration: "24 hours",
    lessons: 320,
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=250&fit=crop",
    fullDescription: "Dive into the world of Machine Learning and AI. Learn popular algorithms, work with real datasets, and build predictive models using Python, scikit-learn, TensorFlow, and Keras.",
  },
  {
    title: "React & TypeScript Bootcamp",
    description: "Master modern React development with TypeScript",
    duration: "16 hours",
    lessons: 200,
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
    fullDescription: "Build type-safe React applications with TypeScript. Learn React hooks, context API, custom hooks, testing with Jest, and best practices for scalable React applications.",
  },
  {
    title: "DevOps & Cloud Computing",
    description: "AWS, Docker, Kubernetes, and CI/CD pipelines",
    duration: "20 hours",
    lessons: 280,
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=250&fit=crop",
    fullDescription: "Master DevOps practices and cloud infrastructure. Learn Docker containerization, Kubernetes orchestration, AWS services, CI/CD pipelines with Jenkins, and infrastructure as code with Terraform.",
  },
];

export const CourseCarousel = () => {
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);

  return (
    <>
      <section className="py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-3 md:mb-4">Explore More Courses</h2>
          <p className="text-center text-sm md:text-base text-muted-foreground mb-8 md:mb-12">
            Continue your learning journey with our other popular courses
          </p>
          
          <Carousel className="w-full">
            <CarouselContent className="-ml-2 md:-ml-4">
              {courses.map((course, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                  <Card className="bg-card border-border hover:border-primary transition-colors h-full flex flex-col">
                    <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                      <img 
                        src={course.image} 
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader className="p-4 md:p-6">
                      <CardTitle className="text-lg md:text-xl">{course.title}</CardTitle>
                      <CardDescription className="text-sm md:text-base text-muted-foreground">
                        {course.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 md:space-y-3 p-4 md:p-6 pt-0 mt-auto">
                      <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                        <Clock className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                        <BookOpen className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                        <span>{course.lessons} Lessons</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                        <TrendingUp className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                        <span>{course.level}</span>
                      </div>
                      <button 
                        onClick={() => setSelectedCourse(course)}
                        className="w-full mt-3 md:mt-4 px-4 py-2 text-sm md:text-base bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-medium transition-colors"
                      >
                        View Details
                      </button>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>

      <Dialog open={!!selectedCourse} onOpenChange={() => setSelectedCourse(null)}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          {selectedCourse && (
            <>
              <DialogHeader>
                <div className="aspect-video w-full overflow-hidden rounded-lg mb-4">
                  <img 
                    src={selectedCourse.image} 
                    alt={selectedCourse.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <DialogTitle className="text-2xl">{selectedCourse.title}</DialogTitle>
                <DialogDescription className="text-base">
                  {selectedCourse.description}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{selectedCourse.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>{selectedCourse.lessons} Lessons</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>{selectedCourse.level}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Course Overview</h4>
                  <p className="text-muted-foreground">{selectedCourse.fullDescription}</p>
                </div>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
                  Enroll in This Course
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

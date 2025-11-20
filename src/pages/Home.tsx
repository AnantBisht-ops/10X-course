import { Link } from "react-router-dom";
import { CheckCircle2, Users, Calendar, Briefcase } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-image.jpg";

const Home = () => {
  const courses = [
    {
      title: "AI for Marketers",
      description: "Master AI workflows to automate content, ads, analytics, and client delivery.",
      link: "/course/marketers",
    },
    {
      title: "AI for Finance Professionals",
      description: "Automate reporting, forecasting, reconciliations, and data analysis.",
      link: "/course/finance",
    },
    {
      title: "AI for HR & People Teams",
      description: "Streamline recruitment, onboarding, employee engagement, and HR operations.",
      link: "/courses",
    },
    {
      title: "AI for Sales & Business Development",
      description: "Enhance lead generation, customer insights, and sales automation.",
      link: "/courses",
    },
    {
      title: "AI for Operations Teams",
      description: "Optimize processes, inventory management, and operational efficiency.",
      link: "/courses",
    },
    {
      title: "AI for Senior Leaders",
      description: "Strategic AI adoption, team transformation, and executive decision-making.",
      link: "/courses",
    },
  ];

  const pillars = [
    {
      icon: Briefcase,
      title: "Real Projects",
      description: "Work on industry-relevant case studies and projects you can showcase.",
    },
    {
      icon: Calendar,
      title: "Live Weekend Training",
      description: "Interactive sessions that fit your working professional schedule.",
    },
    {
      icon: CheckCircle2,
      title: "AI Workflows You Can Implement",
      description: "Practical automation strategies ready to deploy in your workplace.",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Marketing Manager, Tech Startup",
      content: "The AI for Marketers course transformed how our team approaches content creation. We've automated 60% of our workflow and tripled our output.",
    },
    {
      name: "Rajesh Kumar",
      role: "Finance Director, FMCG",
      content: "Exceptional training. The finance automation workflows saved our team 20+ hours weekly on reporting and reconciliation tasks.",
    },
    {
      name: "Anita Desai",
      role: "Head of HR, Consulting Firm",
      content: "The AI tools we learned have revolutionized our recruitment process. Time-to-hire reduced by 40%, candidate quality significantly improved.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Become a 10X Professional with AI Skills
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">
                Industry-ready AI courses designed for Marketers, Finance Teams, Leaders, Analysts, and Working Professionals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/courses"
                  className="px-8 py-4 bg-primary text-primary-foreground text-center font-medium hover:opacity-90 transition-opacity"
                >
                  Explore Courses
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 border-2 border-primary text-center font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  Join This Month's Cohort
                </Link>
              </div>
            </div>
            <div className="animate-fade-in">
              <img
                src={heroImage}
                alt="AI Professional Training"
                className="w-full rounded-sm shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why 10x.in Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why 10x.in?</h2>
            <p className="text-xl text-muted-foreground">Three pillars of professional excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="p-8 bg-background border border-border hover-lift"
              >
                <pillar.icon className="w-12 h-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                <p className="text-muted-foreground">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Popular Courses</h2>
            <p className="text-xl text-muted-foreground">Choose your path to AI mastery</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <Link
                key={index}
                to={course.link}
                className="p-8 border border-border hover-lift bg-card"
              >
                <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
                <p className="text-muted-foreground mb-6">{course.description}</p>
                <span className="text-sm font-medium border-b-2 border-foreground pb-1">
                  View Curriculum →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-muted-foreground">Real professionals, real results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 bg-background border border-border"
              >
                <p className="text-lg mb-6 italic">"{testimonial.content}"</p>
                <div className="border-t border-border pt-4">
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;

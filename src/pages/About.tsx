import { Target, Lightbulb, Zap, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Simplicity",
      description: "We believe AI should be accessible, not complicated. Our courses cut through the noise and focus on what works.",
    },
    {
      icon: Zap,
      title: "Automation",
      description: "Every workflow we teach is designed to save you time and multiply your output without sacrificing quality.",
    },
    {
      icon: Target,
      title: "Executive-Level Clarity",
      description: "We teach AI the way executives think: strategic, results-focused, and immediately applicable to real business challenges.",
    },
    {
      icon: Users,
      title: "Professional Community",
      description: "Join a network of ambitious professionals who are transforming their careers with AI capabilities.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About 10x.in</h1>
            <p className="text-2xl text-muted-foreground">
              Empowering professionals to build AI capabilities that scale their impact.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8">Our Story</h2>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              10x.in was born from a simple observation: while AI tools were becoming incredibly powerful, 
              most working professionals didn't know how to leverage them effectively in their day-to-day work.
            </p>
            <p>
              We saw marketers spending hours on tasks that AI could automate in minutes. Finance teams 
              drowning in manual reconciliations. HR professionals overwhelmed with repetitive screening processes. 
              The gap between AI's potential and its practical application was massive.
            </p>
            <p>
              That's why we created 10x.in — not another theoretical AI course, but a practical training program 
              designed for working professionals. Every workflow we teach has been tested in real business environments. 
              Every automation technique is designed to deliver immediate value.
            </p>
            <p>
              Our mission is to help you become 10 times more effective at what you do, by mastering AI tools 
              and workflows that are relevant to your specific role and industry.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="border-2 border-primary p-12 text-center">
            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl text-muted-foreground">
              To transform working professionals into AI-powered experts who can automate workflows, 
              scale their impact, and deliver exceptional results in their domains — whether that's marketing, 
              finance, operations, or leadership.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="border border-border bg-background p-8">
                <value.icon className="w-12 h-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Created Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8">Why We Created 10x.in</h2>
          <div className="space-y-8">
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-bold mb-3">The AI Skills Gap</h3>
              <p className="text-muted-foreground text-lg">
                Most professionals know AI is important but don't know where to start or how to apply it 
                to their specific work. We bridge that gap with role-specific, practical training.
              </p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-bold mb-3">Real-World Application</h3>
              <p className="text-muted-foreground text-lg">
                Theory doesn't change careers — practical skills do. Every course is designed around 
                workflows you can implement immediately in your workplace.
              </p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-bold mb-3">Professional Schedules</h3>
              <p className="text-muted-foreground text-lg">
                Our weekend live sessions and project-based learning fit into the busy schedules of 
                working professionals who are committed to growth but can't pause their careers.
              </p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-bold mb-3">Measurable Impact</h3>
              <p className="text-muted-foreground text-lg">
                We don't just teach AI — we help you automate tasks, save time, and deliver better 
                results. Our success is measured by the hours you save and the value you create.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Meet the Team</h2>
          <div className="border border-border bg-background p-12 text-center">
            <p className="text-xl text-muted-foreground mb-8">
              Our instructors are practicing professionals who have implemented AI workflows in 
              real business environments across marketing, finance, operations, and leadership roles.
            </p>
            <p className="text-xl text-muted-foreground">
              They bring practical experience from Fortune 500 companies, fast-growing startups, 
              and leading consulting firms — ensuring every lesson is grounded in real-world application.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Courses = () => {
  const allCourses = [
    {
      title: "AI for Marketers",
      description: "Master AI workflows to automate content, ads, analytics, and client delivery.",
      link: "/course/marketers",
    },
    {
      title: "AI for Finance Professionals",
      description: "Automate reporting, forecasting, reconciliations, data cleaning, and dashboards.",
      link: "/course/finance",
    },
    {
      title: "AI for HR & People Teams",
      description: "Streamline recruitment, onboarding, employee engagement, and performance management.",
      link: "/courses",
    },
    {
      title: "AI for Sales & Business Development",
      description: "Enhance lead generation, customer insights, CRM automation, and sales forecasting.",
      link: "/courses",
    },
    {
      title: "AI for Operations Teams",
      description: "Optimize supply chain, inventory management, process automation, and logistics.",
      link: "/courses",
    },
    {
      title: "AI for Senior Leaders",
      description: "Strategic AI adoption, organizational transformation, and executive decision-making.",
      link: "/courses",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">All AI Courses at 10x.in</h1>
            <p className="text-xl text-muted-foreground">
              Choose the course that aligns with your professional role and transform your career with AI capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allCourses.map((course, index) => (
              <div
                key={index}
                className="border border-border bg-card p-8 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
                <p className="text-muted-foreground mb-8">{course.description}</p>
                <Link
                  to={course.link}
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  View Curriculum
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-secondary border border-border p-12 max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Can't decide which course?</h2>
              <p className="text-muted-foreground mb-6">
                Get personalized guidance from our team to find the perfect AI course for your career goals.
              </p>
              <Link
                to="/contact"
                className="inline-block px-8 py-4 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Get Course Guidance
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Courses;

import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { useState } from "react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold tracking-tight hover:opacity-70 transition-opacity">
            10x.in
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium hover:text-muted-foreground transition-colors">
              Home
            </Link>
            <Link to="/courses" className="text-sm font-medium hover:text-muted-foreground transition-colors">
              Courses
            </Link>
            <Link to="/about" className="text-sm font-medium hover:text-muted-foreground transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-sm font-medium hover:text-muted-foreground transition-colors">
              Contact
            </Link>
            <Link
              to="/courses"
              className="px-6 py-2 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Explore Courses
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 animate-fade-in">
            <Link
              to="/"
              className="block py-2 text-sm font-medium hover:text-muted-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/courses"
              className="block py-2 text-sm font-medium hover:text-muted-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            <Link
              to="/about"
              className="block py-2 text-sm font-medium hover:text-muted-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block py-2 text-sm font-medium hover:text-muted-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

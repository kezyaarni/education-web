import { Link } from "react-router-dom";

const Navigation = () => {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Tesis", href: "#thesis" },
    { label: "Arguments", href: "#arguments" },
    { label: "Impact", href: "#impact" },
    { label: "Reiteration", href: "#reiteration" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm z-50 border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary">
            ChildEducation
          </Link>
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

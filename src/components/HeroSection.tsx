import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-teacher-children.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen bg-section-beige pt-24 pb-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-wider text-muted-foreground">
              E-MODUL 1
            </p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              The Benefits Of{" "}
              <span className="text-primary">early Childhood Education</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              "An early start is the key to lifelong success."
            </p>
            <Button variant="cta" size="lg">
              Learn More
            </Button>
          </div>
          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Teacher reading to children"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

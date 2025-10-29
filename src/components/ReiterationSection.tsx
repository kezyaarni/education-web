import heroImage from "@/assets/hero-teacher-children.jpg";
import childrenBlocks from "@/assets/children-blocks.jpg";
import boyReading from "@/assets/boy-reading.jpg";
import girlBlocks from "@/assets/girl-blocks.jpg";
import childrenArt from "@/assets/children-art.jpg";
import childrenCelebrating from "@/assets/children-celebrating.jpg";
import childrenGroup from "@/assets/children-group.jpg";

const ReiterationSection = () => {
  const images = [
    { src: heroImage, alt: "Teacher and children", className: "top-16 left-8 w-24 h-24" },
    { src: childrenBlocks, alt: "Children with blocks", className: "top-8 left-32 w-28 h-28" },
    { src: boyReading, alt: "Boy reading", className: "top-32 left-16 w-20 h-20" },
    { src: girlBlocks, alt: "Girl with blocks", className: "top-16 right-8 w-32 h-32" },
    { src: childrenArt, alt: "Children doing art", className: "top-40 right-32 w-24 h-24" },
    { src: childrenCelebrating, alt: "Children celebrating", className: "bottom-16 left-24 w-28 h-28" },
    { src: childrenGroup, alt: "Group of children", className: "bottom-8 right-16 w-32 h-32" },
    { src: heroImage, alt: "Education scene", className: "bottom-32 right-48 w-20 h-20" },
  ];

  return (
    <section id="reiteration" className="relative py-20 bg-section-teal text-primary-foreground overflow-hidden">
      {/* Scattered Images Background */}
      <div className="absolute inset-0 opacity-20">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute ${img.className} rounded-full overflow-hidden shadow-lg`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wider text-primary-foreground/80 mb-4">
            05 : CONCLUSION
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Reiteration
          </h2>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg leading-relaxed mb-8">
            In conclusion, early childhood education is not just about teaching academic skills, but also about shaping children’s character, confidence, and curiosity. Therefore, every child should have access to quality early education to build a strong foundation for a better future.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReiterationSection;

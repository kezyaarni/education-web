import childrenBlocks from "@/assets/children-blocks.jpg";
import boyReading from "@/assets/boy-reading.jpg";
import girlBlocks from "@/assets/girl-blocks.jpg";

const ThesisSection = () => {
  return (
    <section id="thesis" className="py-20 bg-section-mint">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
            02 : TESIS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Thesis
          </h2>
          <p className="text-base max-w-3xl mx-auto text-foreground leading-relaxed">
          I strongly believe that early childhood education is crucial because it builds the foundation for a child’s future success in learning, health, and social development. During the early years, children have the best opportunity to grow and develop their potential through proper guidance and education. Research by the National Bureau of Economic Research (NBER, 2016) shows that quality early education programs can yield a 13% annual return on investment through better academic and life outcomes. Similarly, a meta-analysis by the U.S. National Institutes of Health (NIH, 2018) found that children who attend early education programs are more likely to graduate from high school and develop stronger social and cognitive skills.
    
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto mt-16">
          {/* Left Image */}
          <div className="flex justify-center">
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg">
              <img
                src={childrenBlocks}
                alt="Children playing with blocks"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center - Main Image and Badge */}
          <div className="flex flex-col items-center gap-8">
            <div className="w-64 h-64 rounded-full overflow-hidden shadow-xl">
              <img
                src={boyReading}
                alt="Boy reading a book"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-primary text-primary-foreground rounded-full px-8 py-6 text-center shadow-lg">
              <p className="font-bold text-sm">Building strong</p>
              <p className="font-bold text-sm">foundational</p>
              <p className="font-bold text-sm">success</p>
            </div>
          </div>

          {/* Right Image and Badge */}
          <div className="flex flex-col items-center gap-8">
            <div className="bg-primary text-primary-foreground rounded-full px-8 py-6 text-center shadow-lg">
              <p className="font-bold text-sm">Nurturing society's</p>
              <p className="font-bold text-sm">curiosity</p>
            </div>
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg">
              <img
                src={girlBlocks}
                alt="Girl with building blocks"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThesisSection;

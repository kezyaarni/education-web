import girlBlocks from "@/assets/girl-blocks.jpg";
import childrenCandlelight from "@/assets/children-candlelight.jpg";
import { Quote } from "lucide-react";

const ImpactSection = () => {
  return (
    <>
      {/* Positive Impact Section */}
      <section className="py-20 bg-section-mint">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
              04 : IMPACT
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Positive Impact
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="flex justify-center">
              <div className="w-80 h-80 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={girlBlocks}
                  alt="Child with educational toys"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6">
              <Quote className="w-12 h-12 text-accent" />
              <p className="text-lg leading-relaxed text-foreground">
                Early childhood education helps children develop strong thinking, language, and social skills from an early age. It builds confidence, creativity, and independence while preparing them for future learning. Studies also show that it can improve long-term academic success and reduce inequality between children from different backgrounds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Negative Impact Section */}
      <section id="impact" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Negative Impact
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6 order-2 md:order-1">
              <p className="text-lg leading-relaxed text-foreground">
               However, quality early education can be expensive and not accessible for everyone. Some schools focus too much on academics instead of play and creativity, which may cause stress and reduce children’s enjoyment in learning.
              </p>
            </div>
            <div className="flex justify-center order-1 md:order-2">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-xl">
                <img
                  src={childrenCandlelight}
                  alt="Children studying by candlelight"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ImpactSection;

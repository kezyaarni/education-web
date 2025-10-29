import childrenArt from "@/assets/children-art.jpg";
import childrenCelebrating from "@/assets/children-celebrating.jpg";
import childrenGroup from "@/assets/children-group.jpg";

const ArgumentsSection = () => {
  const educationArguments = [
    {
      id: "First",
      image: childrenArt,
      alt: "Children doing art",
      text: "Early childhood education develops children’s thinking and language skills. Through fun learning activities like stories, songs, and games, children learn basic concepts such as numbers, letters, and colors while improving their communication skills.",
    },
    {
      id: "Second",
      image: childrenCelebrating,
      alt: "Children celebrating",
      text: "It helps build social and emotional intelligence. Children learn to share, cooperate, and express their feelings in healthy ways. They also become more confident and independent in daily life.",
    },
    {
      id: "Third",
      image: childrenGroup,
      alt: "Group of children",
      text: "early education prepares children for formal schooling. They get used to routines, following instructions, and focusing on tasks, which makes it easier for them to adapt and enjoy learning in primary school.ld",
    },
  ];

  return (
    <section id="arguments" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
            03 : ARGUMENTS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            Arguments
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {educationArguments.map((arg) => (
            <div key={arg.id} className="bg-card rounded-3xl p-8 shadow-md">
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg">
                  <img
                    src={arg.image}
                    alt={arg.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-primary">{arg.id}</h3>
                <p className="text-sm text-foreground leading-relaxed">
                  {arg.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArgumentsSection;

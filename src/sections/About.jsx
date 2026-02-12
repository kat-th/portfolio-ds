import { Code2, Lightbulb, Rocket, Users, ChevronRight } from "lucide-react";

const technologies = [
  "Python",
  "SQL",
  "AWS",
  "GCP",
  "R",
  "Git",
  "CI/CD",
  "Tableau / Looker",
  "QuickSight",
  "ETL Pipeline",
  "A/B Testing",
  "Data Modeling",
  "Apache Spark",
  "Docker",
  "TypeScript",
  "React",
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-lg font-bold tracking-wider uppercase">
                About Me
              </span>
            </div>

            {/* <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2> */}

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I specialize in translating complex, ambiguous business problems
                into measurable, data-driven solutions. My work spans predictive
                modeling, attribution analysis, forecasting, and performance
                optimization across large operational networks. I’ve developed
                site-level attribution models, risk forecasting frameworks, and
                ramp performance models that supported 300+ fulfillment centers
                and multi-million dollar operational initiatives.
              </p>
              <p>
                With a strong foundation in Python, SQL, and AWS-based data
                systems, I not only build and validate models but also
                productionize them into automated workflows to ensure insights
                are reliable, repeatable, and actionable. I’m particularly
                interested in roles where I can deepen my impact in statistical
                modeling, experimentation, and scalable machine learning systems
                that influence real-world decisions.
              </p>
            </div>
          </div>

          {/* Right Column - Technologies */}
          <div className="space-y-8 animate-fade-in animation-delay-300">
            <div>
              {/* <p className="mb-6 text-secondary-foreground">
                Technologies I Work With
              </p> */}
              <p className="text-muted-foreground mb-8">
                Technologies / Frameworks I work with
              </p>

              <div className="grid grid-cols-2 gap-4">
                {technologies.map((tech, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <ChevronRight className="w-4 h-4 text-emerald-400" />
                    <span className="text-gray-300 font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

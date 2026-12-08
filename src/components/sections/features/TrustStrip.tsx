import ScrollReveal from "@/components/ui/ScrollReveal";
import { Award, Heart, Users } from "lucide-react";

const trustItems = [
  {
    icon: Award,
    text: "Board-quality clinical expertise with modern 3D diagnostics",
  },
  {
    icon: Heart,
    text: "Warm, personalized care for every family we treat",
  },
  {
    icon: Users,
    text: "Trusted by 1,000+ local families",
  },
];

export default function TrustStrip() {
  return (
    <section aria-label="Trust highlights" className="py-6 md:py-8">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up">
          <div className="card rounded p-4 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center">
            {trustItems.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div key={idx} className="flex items-center gap-3.5 justify-center md:justify-start px-2">
                  <div className="p-2.5 rounded bg-primary-cta/10 text-primary-cta shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-sm md:text-base font-medium leading-snug text-foreground text-balance">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}


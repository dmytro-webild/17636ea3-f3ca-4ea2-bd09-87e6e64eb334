import ScrollReveal from "@/components/ui/ScrollReveal";
import { Scan, Percent, Calendar, Sparkles } from "lucide-react";

const factTiles = [
  {
    icon: Scan,
    title: "100% Digital Scans / No Putty",
  },
  {
    icon: Percent,
    title: "0% Interest In-House Financing (Direct Billing)",
  },
  {
    icon: Calendar,
    title: "Multi-Child Scheduling",
  },
  {
    icon: Sparkles,
    title: "Free 3D Exam",
  },
];

export default function FactTilesRow() {
  return (
    <section aria-label="Key practice facts" className="py-4 md:py-6">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 xl:gap-4">
            {factTiles.map((tile, idx) => {
              const IconComp = tile.icon;
              return (
                <div
                  key={idx}
                  className="card rounded p-5 md:p-6 flex flex-col items-center justify-center text-center gap-3 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="p-3 rounded-full bg-primary-cta/10 text-primary-cta shrink-0">
                    <IconComp className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <p className="text-sm md:text-base font-semibold leading-snug text-foreground text-balance">
                    {tile.title}
                  </p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}


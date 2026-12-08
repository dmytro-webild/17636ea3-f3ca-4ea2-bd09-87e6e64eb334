import { Camera } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import Button from "@/components/ui/Button";
import { cls } from "@/lib/utils";

export type CaseItem = {
  tag: string;
  title: string;
  description: string;
};

interface CaseGalleryGridProps {
  tag: string;
  title: string;
  description: string;
  primaryButton?: { text: string; href: string };
  items: CaseItem[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
  className?: string;
}

const CaseGalleryGrid = ({
  tag,
  title,
  description,
  primaryButton,
  items,
  textAnimation,
  className,
}: CaseGalleryGridProps) => {
  return (
    <section aria-label="Smile Gallery Cases" className={cls("py-8 md:py-12", className)}>
      <div className="w-content-width mx-auto flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>{tag}</p>
          </div>

          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={true}
            tag="h2"
            className="md:max-w-8/10 text-4xl md:text-5xl xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
          />

          <TextAnimation
            text={description}
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="md:max-w-7/10 text-base md:text-lg leading-snug text-center text-balance"
          />

          {primaryButton && (
            <div className="flex justify-center gap-3 mt-2 md:mt-3">
              <Button text={primaryButton.text} href={primaryButton.href} variant="primary" />
            </div>
          )}
        </div>

        <ScrollReveal variant="slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {items.map((item) => (
              <div
                key={item.title}
                className="card rounded p-4 md:p-5 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-0.5 h-full"
              >
                {/* Placeholder Image Area */}
                <div className="relative aspect-[16/10] w-full rounded overflow-hidden bg-foreground/5 flex flex-col items-center justify-center p-6 gap-2.5 group">
                  <div className="size-11 rounded-full card flex items-center justify-center text-primary-cta shadow-sm">
                    <Camera className="size-5 text-foreground/70" />
                  </div>
                  <div className="flex flex-col items-center gap-0.5 text-center">
                    <span className="text-sm font-medium text-foreground/80">Case photo coming soon</span>
                    <span className="text-xs text-foreground/50">Before & After clinical photography</span>
                  </div>
                  <div className="absolute top-3 left-3 px-2.5 py-1 text-xs font-medium card rounded">
                    <p>{item.tag}</p>
                  </div>
                </div>

                {/* Caption / Content */}
                <div className="flex flex-col gap-1.5 flex-1 justify-between">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg md:text-xl font-semibold leading-snug text-balance">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/80 text-balance">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CaseGalleryGrid;

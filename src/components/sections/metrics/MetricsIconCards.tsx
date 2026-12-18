import type { LucideIcon } from "lucide-react";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import GridOrCarousel from "@/components/ui/GridOrCarousel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { resolveIcon } from "@/utils/resolve-icon";

type Metric = {
  icon: string | LucideIcon;
  title: string;
  value: string;
};

const MetricsIconCards = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  metrics,
  textAnimation,
}: {
  tag: string;
  title: string;
  description: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  metrics: Metric[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
}) => (
  <section aria-label="Metrics section" className="py-12 md:py-16">
    <div className="flex flex-col gap-8 md:gap-12">
      <div className="flex flex-col items-center gap-3 w-content-width mx-auto">
        <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
          <p>{tag}</p>
        </div>

        <TextAnimation
          text={title}
          variant={textAnimation}
          gradientText={true}
          tag="h2"
          className="md:max-w-8/10 text-4xl sm:text-5xl lg:text-6xl leading-[1.15] font-semibold text-center text-balance"
        />

        <TextAnimation
          text={description}
          variant={textAnimation}
          gradientText={false}
          tag="p"
          className="md:max-w-7/10 text-base sm:text-lg md:text-xl leading-relaxed text-center text-balance opacity-85"
        />

        {(primaryButton || secondaryButton) && (
          <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
            {primaryButton && <Button text={primaryButton.text} href={primaryButton.href} variant="primary"/>}
            {secondaryButton && <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary" animationDelay={0.1} />}
          </div>
        )}
      </div>

      <ScrollReveal variant="slide-up">
        <GridOrCarousel>
          {metrics.map((metric) => {
            const IconComponent = resolveIcon(metric.icon);

            return (
              <div
                key={metric.title}
                className="card rounded p-6 sm:p-7 md:p-8 flex flex-col items-center justify-between text-center gap-4 transition-all duration-200 hover:-translate-y-0.5 h-full min-h-48"
              >
                <div className="p-3.5 rounded-full bg-primary-cta/10 text-primary-cta shrink-0 flex items-center justify-center">
                  <IconComponent className="size-6 text-primary-cta" strokeWidth={1.75} />
                </div>
                <div className="flex flex-col items-center justify-center gap-1.5 w-full">
                  <span className="text-sm sm:text-base font-semibold text-foreground/75 tracking-tight text-balance">
                    {metric.title}
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold text-foreground leading-snug text-balance">
                    {metric.value}
                  </span>
                </div>
              </div>
            );
          })}
        </GridOrCarousel>
      </ScrollReveal>
    </div>
  </section>
);

export default MetricsIconCards;

import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { cls } from "@/lib/utils";

type PricingPlan = {
  tag: string;
  price: string;
  description: string;
  features: string[];
  highlight?: string;
  primaryButton: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
};

const PricingHighlightedCards = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  plans,
  textAnimation,
  className,
}: {
  tag: string;
  title: string;
  description: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  plans: PricingPlan[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
  className?: string;
}) => (
  <section aria-label="Pricing section" className={cls("py-8 md:py-12", className)}>
    <div className="flex flex-col gap-6 md:gap-8">
      <div className="flex flex-col items-center w-content-width mx-auto gap-2">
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
          className="md:max-w-7/10 text-base md:text-lg leading-snug text-center text-balance text-foreground/80"
        />

        {(primaryButton || secondaryButton) && (
          <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
            {primaryButton && <Button text={primaryButton.text} href={primaryButton.href} variant="primary"/>}
            {secondaryButton && <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary" animationDelay={0.1} />}
          </div>
        )}
      </div>

      <ScrollReveal variant="slide-up">
        <div className="flex flex-wrap justify-center items-stretch gap-4 md:gap-5 lg:gap-6 w-content-width mx-auto">
          {plans.map((plan) => {
            const isHighlighted = Boolean(plan.highlight);

            return (
              <div
                key={plan.tag}
                className={cls(
                  "flex flex-col w-full md:w-[calc(33.333%-1.15rem)] relative transition-all duration-300",
                  isHighlighted ? "md:scale-105 lg:scale-108 z-10 my-2 md:my-0" : "z-0"
                )}
              >
                {/* Highlight Badge */}
                {plan.highlight ? (
                  <div className="bg-[#0189BB] text-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-center rounded-t-[var(--radius)] border-2 border-b-0 border-[#0189BB] shadow-xs">
                    {plan.highlight}
                  </div>
                ) : null}

                <div
                  className={cls(
                    "flex flex-col items-center gap-3 p-4 md:p-5 flex-1 text-center card",
                    isHighlighted
                      ? "rounded-b-[var(--radius)] rounded-t-none border-2 border-t-0 border-[#0189BB] bg-background-accent shadow-lg shadow-[#0189BB]/15"
                      : "rounded-[var(--radius)]"
                  )}
                >
                  {/* Price & Plan Tag */}
                  <div className="flex flex-col gap-0.5 items-center pt-1">
                    <span
                      className={cls(
                        "font-bold text-foreground tracking-tight",
                        isHighlighted ? "text-3xl md:text-4xl lg:text-5xl" : "text-2xl md:text-3xl lg:text-4xl"
                      )}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm font-semibold text-foreground">{plan.tag}</span>
                    {plan.description && (
                      <span className="text-xs text-foreground/70 leading-snug">{plan.description}</span>
                    )}
                  </div>

                  <div className="h-px w-full bg-foreground/10 my-0.5" />

                  {/* Feature List (2-3 items) */}
                  <div className="flex flex-col gap-2.5 w-full my-auto py-1">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2 text-left">
                        <div className="p-1 rounded-full bg-primary-cta/10 text-primary-cta shrink-0 mt-0.5">
                          <Check className="size-3.5" strokeWidth={2.5} />
                        </div>
                        <span className="text-xs md:text-sm leading-snug text-foreground/90">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col gap-2 w-full mt-2">
                    <Button
                      text={plan.primaryButton.text}
                      href={plan.primaryButton.href}
                      variant="primary"
                      className="w-full text-xs md:text-sm py-2"
                    />
                    {plan.secondaryButton && (
                      <Button
                        text={plan.secondaryButton.text}
                        href={plan.secondaryButton.href}
                        variant="secondary"
                        className="w-full text-xs md:text-sm py-2"
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default PricingHighlightedCards;

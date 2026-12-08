import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import GridOrCarousel from "@/components/ui/GridOrCarousel";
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
  <section aria-label="Pricing section" className={cls("py-20", className)}>
    <div className={cls("flex flex-col gap-8 md:gap-10", className && "gap-5 md:gap-7")}>
      <div className="flex flex-col items-center w-content-width mx-auto gap-2">
        <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
          <p>{tag}</p>
        </div>

        <TextAnimation
          text={title}
          variant={textAnimation}
          gradientText={true}
          tag="h2"
          className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
        />

        <TextAnimation
          text={description}
          variant={textAnimation}
          gradientText={false}
          tag="p"
          className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
        />

        {(primaryButton || secondaryButton) && (
          <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
            {primaryButton && <Button text={primaryButton.text} href={primaryButton.href} variant="primary"/>}
            {secondaryButton && <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary"animationDelay={0.1} />}
          </div>
        )}
      </div>

      <ScrollReveal variant="slide-up">
        <GridOrCarousel>
          {plans.map((plan) => (
            <div key={plan.tag} className="flex flex-col h-full">
              <div className={cls("px-5 py-2 text-base font-semibold uppercase tracking-wider text-center", plan.highlight ? "bg-[#C89A53] text-white rounded-t shadow-sm" : "invisible")}>
                {plan.highlight || "placeholder"}
              </div>

              <div className={cls("flex flex-col items-center gap-4 xl:gap-5 2xl:gap-6 p-6 xl:p-7 2xl:p-8 flex-1 card text-center", plan.highlight ? "rounded-t-none rounded-b border-t-0" : "rounded")}>
                <div className="flex flex-col gap-1">
                  <span className="text-5xl md:text-6xl font-extrabold text-[#0E2942]">{plan.price}</span>
                  <span className="text-base font-semibold text-[#0E2942]">{plan.tag}</span>
                </div>

                <div className="h-px w-full bg-foreground/15" />

                <div className="flex flex-col gap-3 w-full">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <div className="flex items-center justify-center shrink-0 size-6 bg-[#5BC889]/15 text-[#5BC889] rounded-full mt-0.5">
                        <Check className="size-3 text-[#5BC889]" strokeWidth={2.5} />
                      </div>
                      <span className="text-base text-left">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3 w-full mt-auto">
                  <Button text={plan.primaryButton.text} href={plan.primaryButton.href} variant="primary" className="w-full" />
                  {plan.secondaryButton && <Button text={plan.secondaryButton.text} href={plan.secondaryButton.href} variant="secondary" className="w-full" />}
                </div>
              </div>
            </div>
          ))}
        </GridOrCarousel>
      </ScrollReveal>
    </div>
  </section>
);

export default PricingHighlightedCards;

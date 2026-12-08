import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import Button from "@/components/ui/Button";
import { cls } from "@/lib/utils";

const ContactCta = ({
  tag,
  text,
  primaryButton,
  secondaryButton,
  textAnimation,
  className,
}: {
  tag: string;
  text: string;
  primaryButton: { text: string; href: string };
  secondaryButton: { text: string; href: string };
  textAnimation: "slide-up" | "fade-blur" | "fade";
  className?: string;
}) => {
  return (
    <section aria-label="Contact section" className={cls("py-8 md:py-12", className)}>
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up">
          <div className={cls("flex flex-col items-center gap-4 md:gap-6 py-6 md:py-8 px-6 md:px-8 rounded card", className && "py-4 md:py-6")}>
            <div className="flex flex-col items-center gap-2">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>{tag}</p>
              </div>

              <TextAnimation
                text={text}
                variant={textAnimation}
                gradientText={true}
                tag="h2"
                className="md:max-w-8/10 text-3xl md:text-4xl xl:text-5xl leading-[1.15] font-semibold text-center text-balance"
              />

              <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
                <Button text={primaryButton.text} href={primaryButton.href} variant="primary" />
                <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary" animationDelay={0.1} />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactCta;

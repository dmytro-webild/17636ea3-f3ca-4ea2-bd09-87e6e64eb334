import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import CaseGalleryGrid, { type CaseItem } from "@/components/sections/features/CaseGalleryGrid";
import FaqTwoColumn from "@/components/sections/faq/FaqTwoColumn";
import ContactCta from "@/components/sections/contact/ContactCta";

const caseItems: CaseItem[] = [
  {
    tag: "Clear Aligners",
    title: "Case 01 — Clear Aligners, 14 months",
    description: "Correction of upper arch crowding and smile widening using customized clear aligner trays.",
  },
  {
    tag: "Ceramic Braces",
    title: "Case 02 — Clear Ceramic Braces, 18 months",
    description: "Treatment of severe bite misalignment and rotated canine teeth with low-profile ceramic brackets.",
  },
  {
    tag: "Teen Aligners",
    title: "Case 03 — Teen Clear Aligners, 12 months",
    description: "Diastema closure and arch leveling with removable clear aligners tailored for high school schedule.",
  },
  {
    tag: "Young Adult",
    title: "Case 04 — Young Adult Aligners, 15 months",
    description: "Discreet alignment for young professional preparing for career and milestone events.",
  },
  {
    tag: "Combination Care",
    title: "Case 05 — Comprehensive Care, 20 months",
    description: "Full arch correction addressing severe deep bite and spacing with custom retention plan.",
  },
  {
    tag: "Express Aligners",
    title: "Case 06 — Express Clear Aligners, 10 months",
    description: "Targeted anterior tooth alignment for minor spacing and quick cosmetic enhancement.",
  },
];

export default function ForTeensPage() {
  return (
    <StyleProvider siteBackground="aurora" heroBackground="horizonGlow" buttonVariant="stagger">
      <SiteBackgroundSlot />

      <div id="teens-hero" data-section="teens-hero">
        <HeroSplit
          textAnimation="slide-up"
          tag="For Teens & Young Adults"
          title="Real Results From Real Patients"
          description="Explore actual smile transformations treated by our doctor, showcasing real alignment results for teens and young adults."
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          imageSrc="https://storage.googleapis.com/webild/default/templates/dentist/services/service3.avif?_wi=3"
          className="pt-8 pb-8 md:py-12"
        />
      </div>

      <div id="smile-cases" data-section="smile-cases">
        <CaseGalleryGrid
          textAnimation="slide-up"
          tag="Smile Gallery"
          title="Before & After Transformations"
          description="Browse real clinical outcomes from our patient library. Clinical photos coming soon."
          items={caseItems}
          className="py-8 md:py-12"
        />
      </div>

      <div id="teen-faq" data-section="teen-faq">
        <FaqTwoColumn
          textAnimation="slide-up"
          tag="Teen FAQs"
          title="Common Questions from Teens & Young Adults"
          description="Everything you want to know about living with aligners or braces."
          className="py-8 md:py-12"
          items={[
            {
              question: "Will people notice if I am wearing clear aligners?",
              answer: "Clear aligners are made from ultra-thin, medical-grade transparent polymer engineered to fit tightly over your teeth. Most people will not notice unless you point them out!",
            },
            {
              question: "How many hours a day do I need to wear aligners?",
              answer: "For best results, aligners should be worn 20 to 22 hours per day, taking them out only to eat, drink non-water beverages, and brush.",
            },
          ]}
        />
      </div>

      <div id="teens-cta" data-section="teens-cta">
        <ContactCta
          textAnimation="slide-up"
          tag="Start Your Smile Transformation"
          text="Ready to Build a Smile You Love?"
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          secondaryButton={{ text: "Explore Treatment Options", href: "/treatments" }}
          className="py-8 md:py-12"
        />
      </div>
    </StyleProvider>
  );
}

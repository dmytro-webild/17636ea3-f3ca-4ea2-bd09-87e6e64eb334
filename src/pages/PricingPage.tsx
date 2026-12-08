import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import PricingHighlightedCards from "@/components/sections/pricing/PricingHighlightedCards";
import FaqTwoColumn from "@/components/sections/faq/FaqTwoColumn";
import ContactCta from "@/components/sections/contact/ContactCta";

export default function PricingPage() {
  return (
    <StyleProvider siteBackground="aurora" heroBackground="horizonGlow" buttonVariant="stagger">
      <SiteBackgroundSlot />

      <div id="pricing-hero" data-section="pricing-hero">
        <HeroSplit
          textAnimation="slide-up"
          tag="Transparent Pricing"
          title="Affordable, All-Inclusive Orthodontic Pricing"
          description="Every smile is unique, and pricing varies depending on case complexity and length of care. Your initial consultation is always 100% free, and we provide transparent, all-inclusive quotes with zero hidden fees."
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          secondaryButton={{ text: "Explore Treatment Options", href: "/treatments" }}
          imageSrc="https://storage.googleapis.com/webild/default/templates/dentist/services/service2.avif?_wi=1"
          className="pt-11 pb-10 md:py-12 md:h-auto"
        />
      </div>

      <div id="pricing-plans" data-section="pricing-plans">
        <PricingHighlightedCards
          textAnimation="slide-up"
          tag="Treatment Options & Fees"
          title="Clear & Transparent Pricing Plans"
          description="Select your preferred treatment option below. We offer 0% interest monthly payment options and direct insurance processing to fit your family budget."
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          className="py-14"
          plans={[
            {
              tag: "Initial Consultation",
              price: "$0",
              description: "100% Complimentary Visit",
              features: [
                "Full orthodontic exam with specialist",
                "High-precision 3D intraoral digital scan",
                "Custom treatment plan & timeline",
                "Complete insurance & financing breakdown",
              ],
              primaryButton: { text: "Book Free Consultation", href: "/contact" },
            },
            {
              tag: "Early Orthodontic intervention",
              price: "Starting at $1,500",
              description: "or ~$99/month with 0% interest financing",
              features: [
                "Expanders",
                "Habit-Breaking Appliances",
                "Space Maintenance",
                "Functional Appliances",
              ],
              primaryButton: { text: "Choose Metal Braces", href: "/contact" },
            },
            {
              tag: "Orthodontic Re-Treatment",
              price: "Starting at $4,500",
              description: "or ~$129/month with 0% interest financing",
              features: [
                "Previous Orthodontic Treatment Requiring Further Correction",
                "Relapse Correction",
                "Refinement of the bite",
                "Closing minor spaces",
              ],
              primaryButton: { text: "Choose Ceramic Braces", href: "/contact" },
            },
            {
              tag: "Braces or Clear Aligners",
              price: "Starting at $6,500",
              highlight: "Most Popular Aesthetic Option",
              description: "or ~$139/month with 0% interest financing",
              features: [
                "Comprehensive Orthodontic treatment",
                "Correction of crowding and spacing",
                "Correction of overbite",
                "Correction of Jaw-Asymmetry",
              ],
              primaryButton: { text: "Choose Clear Aligners", href: "/contact" },
            },
            {
              tag: "Retainers & Smile Care",
              price: "Starting at $350",
              description: "Post-treatment retention & care",
              features: [
                "Custom clear acrylic retention appliances",
                "Nighttime wear schedule & guidance",
                "Digital scan storage for easy replacements",
                "1-year warranty & fit guarantee",
              ],
              primaryButton: { text: "Inquire About Retainers", href: "/contact" },
            },
          ]}
        />
      </div>

      <div id="pricing-faq" data-section="pricing-faq">
        <FaqTwoColumn
          textAnimation="slide-up"
          tag="Pricing FAQ"
          title="Frequently Asked Questions About Treatment Costs"
          description="Have questions about costs, insurance, or payments? Here are clear answers to our patients' top questions."
          className="py-14"
          items={[
            {
              question: "What is included in the quoted treatment price?",
              answer: "Our quotes are 100% all-inclusive. They cover all diagnostic scans, brackets or aligners, routine adjustment visits, emergency support, and your initial set of retainers.",
            },
            {
              question: "What monthly payment options are available?",
              answer: "We offer flexible in-house monthly payment plans with 0% interest. You can choose a down payment and monthly amount that comfortably fits your household budget.",
            },
          ]}
        />
      </div>

      <div id="pricing-cta" data-section="pricing-cta">
        <ContactCta
          textAnimation="slide-up"
          tag="Get Your Custom Quote"
          text="Ready to Discover What Your New Smile Will Cost?"
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          secondaryButton={{ text: "Explore Treatment Options", href: "/treatments" }}
          className="py-5 md:py-8"
        />
      </div>
    </StyleProvider>
  );
}

import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import FeaturesDetailedSteps from "@/components/sections/features/FeaturesDetailedSteps";
import FeaturesBento from "@/components/sections/features/FeaturesBento";
import FaqTwoColumn from "@/components/sections/faq/FaqTwoColumn";
import ContactCta from "@/components/sections/contact/ContactCta";

export default function FirstVisitPage() {
  return (
    <StyleProvider siteBackground="aurora" heroBackground="horizonGlow" buttonVariant="stagger">
      <SiteBackgroundSlot />

      <div id="first-visit-hero" data-section="first-visit-hero">
        <HeroSplit
          textAnimation="slide-up"
          tag="Your First Visit"
          title="What to Expect at Your Complimentary Orthodontic Consultation"
          description="Your first visit is all about you. 

We'll explore your smile goals, answer your questions, and provide complimentary photos,         X-rays, and a 3D digital scan. No pressure, just personalized guidance and a clear path forward."
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          secondaryButton={{ text: "Explore Treatment Options", href: "/treatments" }}
          imageSrc="https://storage.googleapis.com/webild/default/templates/dentist/hero/hero1.avif"
          className="pt-11 pb-10 md:py-10 md:h-auto"
        />
      </div>

      <div id="visit-steps" data-section="visit-steps">
        <FeaturesDetailedSteps
          textAnimation="slide-up"
          tag="Step-by-Step Experience"
          title="Your First Appointment in Four Easy Steps"
          description="Here is exactly what happens during your complimentary initial visit at Stillwater Orthodontics."
          layout="horizontal"
          className="py-5 md:py-8"
          steps={[
            {
              tag: "Step 1",
              title: "01",
              subtitle: "Welcome & Check-In",
              description: "Our team welcomes you, answers initial questions, and gives your family a brief tour of our modern office.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1797540806837-3ez86ckp.png",
            },
            {
              tag: "Step 2",
              title: "02",
              subtitle: "Mess-Free 3D Digital Scan",
              description: "In under three minutes, we capture a detailed 3D model of your teeth and bite using advanced digital scanning technology.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1797540836572-io24fmpp.png",
            },
            {
              tag: "Step 3",
              title: "03",
              subtitle: "Specialist Exam & Options",
              description: "Our orthodontist examines your bite alignment, reviews your 3D digital images, and explains clear treatment options.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1797540909233-kmpj76lx.png",
            },
            {
              tag: "Step 4",
              title: "04",
              subtitle: "Custom Plan & Financing",
              description: "We review your personalized timeline, transparent pricing, insurance, and 0% interest payment options so you can decide with confidence.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1797540936860-7d78q5hp.png",
            },
          ]}
        />
      </div>

      <div id="first-visit-checklist" data-section="first-visit-checklist">
        <FeaturesBento
          textAnimation="slide-up"
          tag="Patient Checklist"
          title="How to Prepare for Your Consultation"
          description="Everything you need for a smooth, productive first appointment."
          className="py-13"
          cardHeightClass="h-50"
          compactStats={[
            {
              icon: "ShieldCheck",
              title: "Initial Consultation Fee",
              value: "$0",
            },
            {
              icon: "HeartHandshake",
              title: "In-House Financing",
              value: "0% Int.",
            },
            {
              icon: "CreditCard",
              title: "No credit check",
              value: "No pressure",
            },
          ]}
          features={[
            {
              bentoComponent: "icon-text-marquee",
              title: "What to Bring to Your Appointment",
              description: "No need to worry about what to bring just yet! Once your consultation is booked, our receptionist will reach out with all the details you’ll need for your visit.",
              centerIcon: "CheckCircle",
              marqueeTexts: ["Insurance Details", "Online Patient Form", "List of Questions", "Parent for Minors"],
            },
            {
              bentoComponent: "info-card-marquee",
              title: "Zero Pressure Guarantee",
              description: "Your initial examination and 3D scans are 100% complimentary with no obligation to start treatment on the spot.",
              infoCards: [
                { icon: "ShieldCheck", label: "Cost", value: "100% Free Consultation" },
                { icon: "Sparkles", label: "Diagnostics", value: "3D Digital Scanning" },
                { icon: "HeartHandshake", label: "Financing", value: "0% Interest Options" },
              ],
            },
          ]}
        />
      </div>

      <div id="first-visit-faq" data-section="first-visit-faq">
        <FaqTwoColumn
          textAnimation="slide-up"
          tag="First Visit FAQs"
          title="Frequently Asked Questions About Your First Visit"
          description="Answers to common questions before coming to Stillwater Orthodontics."
          className="py-14"
          items={[
            {
              question: "How long will my initial consultation take?",
              answer: "Plan for approximately 45 to 60 minutes. This gives us ample time for your 3D digital scan, specialist exam, and a thorough discussion of financing and options.",
            },
            {
              question: "What if I don't have orthodontic dental insurance?",
              answer: "Many of our patients do not have orthodontic insurance. We provide affordable, interest-free monthly financing plans directly through our office.",
            },
          ]}
        />
      </div>

      <div id="first-visit-cta" data-section="first-visit-cta">
        <ContactCta
          textAnimation="slide-up"
          tag="Schedule Today"
          text="Ready to Request Your Complimentary First Visit?"
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          secondaryButton={{ text: "The difference", href: "/for-families" }}
          className="py-5 md:py-8"
        />
      </div>
    </StyleProvider>
  );
}

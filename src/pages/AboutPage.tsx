import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import AboutTextSplit from "@/components/sections/about/AboutTextSplit";
import FeaturesMediaCards from "@/components/sections/features/FeaturesMediaCards";
import TeamProfileCards from "@/components/sections/team/TeamProfileCards";
import MetricsIconCards from "@/components/sections/metrics/MetricsIconCards";
import ContactCta from "@/components/sections/contact/ContactCta";

export default function AboutPage() {
  return (
    <StyleProvider siteBackground="aurora" heroBackground="horizonGlow" buttonVariant="stagger">
      <SiteBackgroundSlot />

      <div id="about-hero" data-section="about-hero">
        <HeroSplit
          textAnimation="slide-up"
          tag="About Stillwater Orthodontics"
          title="Over 25 years of combined experience in the field."
          description="Stillwater Orthodontics was founded on a simple belief: orthodontic treatment should be an empowering, positive, and deeply personalized milestone for every child, teenager, and adult."
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          secondaryButton={{ text: "Explore Treatment Options", href: "/treatments" }}
          imageSrc="https://storage.googleapis.com/webild/default/templates/dentist/about/about1.avif?_wi=1"
        />
      </div>

      <div id="our-story" data-section="our-story">
        <AboutTextSplit
          textAnimation="slide-up"
          title="Creating Confidence, Trust & Lifetime Experiences"
          descriptions={[
            "We believe that a great smile is more than just straight teeth — it is the foundation of self-assurance, social confidence, and oral health.",
            "By combining state-of-the-art orthodontic science with an atmosphere of genuine hospitality, we ensure every visit feels supportive, clear, and stress-free.",
          ]}
          primaryButton={{ text: "Your First Visit", href: "/first-visit" }}
        />
      </div>

      <div id="clinical-standards" data-section="clinical-standards">
        <FeaturesMediaCards
          textAnimation="slide-up"
          tag="Clinical Excellence"
          title="State-of-the-Art Care Delivered with Heart"
          description="We stay at the forefront of modern orthodontic technology to make treatment faster, more comfortable, and remarkably precise."
          items={[
            {
              title: "Digital Diagnostics & 3D Scanning",
              description: "Utilizing low-dose digital imaging and intraoral 3D scanners, we map out tooth movement with pin-point digital accuracy before treatment even begins.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/dentist/about/about2.avif?_wi=1",
            },
            {
              title: "Gentle & Biocompatible Materials",
              description: "From ultra-flexible memory wires to crystal-clear biocompatible aligners, we prioritize gentle forces that minimize discomfort.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/dentist/services/service3.avif?_wi=1",
            },
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamProfileCards
          textAnimation="slide-up"
          tag="Our Care Team"
          title="Dedicated Specialists Focused on Your Family"
          description="Our clinical team brings years of specialized orthodontic education, clinical expertise, and a passion for patient comfort."
          items={[
            {
              title: "Dave Vu",
              role: "Specialist Orthodontist",
              description: "Specializing in digital treatment planning, surgical orthodontics, and custom clear aligners.",
              bio: "Dr. Dave Vu earned his Doctorate of Dental Surgery and completed advanced specialty training in Orthodontics. With over 12 years of clinical experience, Dr. Vu specializes in complex bite alignment, surgical orthodontics, and custom clear aligners. He is dedicated to combining cutting-edge 3D treatment planning with gentle, personalized care to ensure comfortable and efficient treatment for every patient.",
              education: "DDS, Specialty Certificate in Orthodontics",
              specialties: ["Clear Aligner Therapy", "Complex Bite Correction", "Digital 3D Treatment Planning"],
              avatarSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1796787367677-e98wbrb5.png",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1796787367677-e98wbrb5.png",
              buttonText: "Meet Specialist",
              buttonHref: "/contact",
            },
            {
              title: "Raisa Catunda",
              role: "Orthodontist & Care Specialist",
              description: "Focusing on pediatric growth guidance, self-ligating braces, and gentle aesthetic orthodontics.",
              bio: "Dr. Raisa Catunda holds a Master of Science in Orthodontics with specialized research in growth guidance and biocompatible aligner materials. Dr. Catunda leads our pediatric and adolescent care programs, focusing on early intervention, self-ligating aesthetic braces, and stress-free appointment experiences for growing families.",
              education: "MS in Orthodontics, Certified Pediatric Specialist",
              specialties: ["Interceptive Orthodontics", "Aesthetic Braces", "Airway & Growth Guidance"],
              avatarSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1796788136319-6a0mwrlx.jpg",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1796788136319-6a0mwrlx.jpg",
              buttonText: "Care Team",
              buttonHref: "/contact",
            },
            {
              title: "Sherif Elkordy",
              role: "Orthodontist & Clinical Director",
              description: "Expert in accelerated orthodontics, TMJ-conscious treatment design, and customized care schedules.",
              bio: "Dr. Sherif Elkordy completed his orthodontic credentials with high distinction and brings extensive expertise in modern smile architecture, TMJ health, and accelerated orthodontic techniques. As our clinical scheduling and care director, Dr. Elkordy works closely with patients to craft flexible, highly effective treatment paths tailored to busy lifestyles.",
              education: "DDS, Board-Eligible Orthodontist, TMJ Specialist",
              specialties: ["Accelerated Orthodontics", "TMJ & Occlusal Therapy", "Custom Smile Architecture"],
              avatarSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1796788246711-ptqd5e5z.png",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1796788246711-ptqd5e5z.png",
              buttonText: "Scheduling",
              buttonHref: "/contact",
            },
          ]}
        />
      </div>

      <div id="values" data-section="values">
        <MetricsIconCards
          textAnimation="slide-up"
          tag="Why Choose Stillwater"
          title="Our Core Commitments to Every Patient"
          description="What sets Stillwater Orthodontics apart in quality, comfort, and patient satisfaction."
          metrics={[
            {
              icon: "Users",
              title: "Multi-Generational Care",
              value: "Family",
            },
            {
              icon: "Sparkles",
              title: "100% Digital 3D Scans",
              value: "Precision",
            },
            {
              icon: "ShieldCheck",
              title: "Transparent Financing",
              value: "0% Interest (Direct Billing)",
            },
          ]}
        />
      </div>

      <div id="about-cta" data-section="about-cta">
        <ContactCta
          textAnimation="slide-up"
          tag="Join Our Family"
          text="Experience the Stillwater Difference"
          primaryButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
          secondaryButton={{ text: "Explore Treatment Options", href: "/treatments" }}
        />
      </div>
    </StyleProvider>
  );
}

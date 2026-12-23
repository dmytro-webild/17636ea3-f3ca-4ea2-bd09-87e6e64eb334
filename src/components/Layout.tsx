import { Outlet } from 'react-router-dom';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarInline from "@/components/ui/NavbarInline";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="aurora" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarInline
        logo=""
        logoImage="https://storage.googleapis.com/webild/users/user_3MGLJMV28y8bVnP1IkR5dvWEUbT/uploaded-1797993857093-ywb8o3ld.png"
        navItems={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
          { name: "The difference", href: "/for-families" },
          { name: "Smile Gallery", href: "/for-teens-young-adults" },
          { name: "First Visit", href: "/first-visit" },
          { name: "Pricing", href: "/pricing" },
          { name: "Contact", href: "/contact" },
        ]}
        ctaButton={{ text: "Book a FREE Consultation Now", href: "/contact" }}
      />
      <main className="flex-grow pt-24 md:pt-32 lg:pt-36 w-full max-w-full overflow-x-clip">
        <Outlet />
      </main>
      <FooterSimple
        brand="Stillwater Orthodontics"
        columns={[
          {
            title: "Treatments & Fees",
            items: [
              { label: "Transparent Pricing", href: "/pricing" },
              { label: "Clear Aligners", href: "/treatments" },
              { label: "Ceramic & Metal Braces", href: "/treatments" },
              { label: "Pediatric Orthodontics", href: "/for-families" },
              { label: "Teen & Adult Solutions", href: "/for-teens-young-adults" },
            ],
          },
          {
            title: "Patient Journey",
            items: [
              { label: "Your First Visit", href: "/first-visit" },
              { label: "For Families", href: "/for-families" },
              { label: "For Teens & Young Adults", href: "/for-teens-young-adults" },
              { label: "Our Philosophy", href: "/about" },
            ],
          },
          {
            title: "Contact & Practice",
            items: [
              { label: "About Stillwater", href: "/about" },
              { label: "Get in Touch", href: "/contact" },
              { label: "123 Ortho Lane, Stillwater, MN 55082", href: "/contact" },
              { label: "651-555-0199", href: "tel:651-555-0199" },
            ],
          },
        ]}
        copyright="© 2026 Stillwater Orthodontics. Exceptional Care for Families."
        links={[{ label: "Privacy Policy", href: "#" }, { label: "Patient Terms", href: "#" }]}
      />
    </StyleProvider>
  );
}

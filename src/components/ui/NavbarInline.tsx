import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { useButtonClick } from "@/hooks/useButtonClick";

interface NavbarInlineProps {
  logo: string;
  logoImage?: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

interface NavItemProps {
  name: string;
  href: string;
  onClick?: () => void;
}

const NavItem = ({ name, href, onClick }: NavItemProps) => {
  const handleClick = useButtonClick(href, onClick);
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`relative py-1 text-[11.5px] min-[980px]:text-[13px] min-[1080px]:text-[14px] min-[1200px]:text-[15px] min-[1320px]:text-[16px] min-[1480px]:text-[17px] min-[1650px]:text-[18px] font-medium tracking-tight transition-colors duration-200 inline-flex items-center whitespace-nowrap shrink-0 ${
        isActive
          ? "text-primary-cta after:w-full"
          : "text-foreground hover:text-primary-cta after:w-0"
      } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary-cta after:transition-all after:duration-300 hover:after:w-full`}
    >
      <span>{name}</span>
    </a>
  );
};

const NavbarInline = ({ logo, logoImage, navItems, ctaButton }: NavbarInlineProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const handleLogoClick = useButtonClick("/");

  return (
    <nav data-section="navbar" className="fixed z-[100] top-4 left-1/2 -translate-x-1/2 w-content-width">
      <div className="flex items-center justify-between px-3 sm:px-5 min-[900px]:px-4 lg:px-7 py-2.5 sm:py-3 lg:py-3.5 rounded-2xl backdrop-blur-md card border border-border/40 shadow-lg min-w-0 overflow-visible relative">
        {/* Brand Logo Anchor */}
        <a
          href="/"
          onClick={handleLogoClick}
          className="pl-0 text-xs min-[900px]:text-sm lg:text-base font-bold tracking-tight text-foreground flex items-center gap-2 shrink-0 group relative z-20"
        >
          {logoImage ? (
            <div className="relative h-10 sm:h-12 min-[900px]:h-14 lg:h-16 w-[160px] sm:w-[200px] min-[900px]:w-[240px] lg:w-[280px] flex items-center shrink-0">
              <img
                src={logoImage}
                alt={logo || "Logo"}
                className="absolute top-1/2 -translate-y-1/2 left-0 h-[105px] sm:h-[125px] min-[900px]:h-[145px] lg:h-[165px] w-auto max-w-[210px] sm:max-w-[270px] min-[900px]:max-w-[330px] lg:max-w-[390px] object-contain shrink-0 transition-transform duration-300 group-hover:scale-105 filter drop-shadow-md z-30"
              />
            </div>
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-primary-cta inline-block" />
          )}
          {logo.trim() ? (
            <span className="font-extrabold tracking-wider text-base min-[900px]:text-lg lg:text-xl">{logo}</span>
          ) : null}
        </a>

        {/* Centralized Navigation Menu */}
        <nav className="hidden min-[900px]:flex items-center justify-center gap-1 min-[980px]:gap-2 min-[1080px]:gap-2.5 min-[1200px]:gap-3.5 min-[1320px]:gap-4 min-[1480px]:gap-4.5 min-[1650px]:gap-5 flex-1 mx-1 min-[980px]:mx-2.5 min-w-0 flex-nowrap z-10 overflow-hidden">
          {navItems.map((item) => (
            <NavItem
              key={item.name}
              name={item.name}
              href={item.href}
            />
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden min-[900px]:block shrink-0 z-20">
          <Button text={ctaButton.text} href={ctaButton.href} variant="primary" animate={false} className="text-xs min-[1080px]:text-sm lg:text-base px-2.5 min-[980px]:px-3 min-[1080px]:px-3.5 lg:px-4.5 py-2 lg:py-2.5 whitespace-nowrap" />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 min-[900px]:hidden z-20">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-foreground hover:text-primary-cta rounded-lg transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="min-[900px]:hidden mt-2 p-5 rounded-2xl card backdrop-blur-xl border border-border/40 shadow-xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavItem
                key={item.name}
                name={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              />
            ))}
          </div>
          <div className="pt-2 border-t border-border/30">
            <Button
              text={ctaButton.text}
              href={ctaButton.href}
              variant="primary"
              animate={false}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-sm sm:text-base py-2.5"
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarInline;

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
      className={`relative py-1 text-[13px] min-[980px]:text-[14px] min-[1180px]:text-[15px] xl:text-base font-medium tracking-tight transition-colors duration-200 inline-flex items-center whitespace-nowrap ${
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
      <div className="flex items-center justify-between px-3 sm:px-5 min-[900px]:px-5 lg:px-7 py-2.5 sm:py-3 lg:py-3.5 rounded-2xl backdrop-blur-md card border border-border/40 shadow-lg min-w-0 overflow-visible">
        {/* Brand Logo Anchor */}
        <a
          href="/"
          onClick={handleLogoClick}
          className="pl-0 text-xs min-[900px]:text-sm lg:text-base font-bold tracking-tight text-foreground flex items-center gap-2 shrink-0 group relative z-20 overflow-visible"
        >
          {logoImage ? (
            <div className="relative flex items-center justify-center shrink-0 overflow-visible">
              <img
                src={logoImage}
                alt={logo || "Logo"}
                className="h-28 sm:h-36 min-[900px]:h-48 lg:h-64 xl:h-72 w-auto max-w-[220px] sm:max-w-[300px] min-[900px]:max-w-[420px] lg:max-w-[580px] xl:max-w-[680px] object-contain shrink-0 transition-transform duration-300 group-hover:scale-105 filter drop-shadow-md -mt-2 sm:-mt-3 min-[900px]:-mt-4 lg:-mt-5 -mb-16 sm:-mb-22 min-[900px]:-mb-30 lg:-mb-40 xl:-mb-44 -ml-1 sm:-ml-2 overflow-visible"
              />
            </div>
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-primary-cta inline-block" />
          )}
          {logo.trim() ? (
            <span className="font-extrabold tracking-wider text-xs min-[900px]:text-sm lg:text-base">{logo}</span>
          ) : null}
        </a>

        {/* Navigation Menu & Actions on the Right */}
        <div className="hidden min-[900px]:flex items-center gap-2.5 min-[980px]:gap-4 min-[1180px]:gap-5 lg:gap-6 min-w-0">
          <nav className="flex items-center gap-2 min-[980px]:gap-3 min-[1180px]:gap-4 lg:gap-5 min-w-0 flex-nowrap">
            {navItems.map((item) => (
              <NavItem
                key={item.name}
                name={item.name}
                href={item.href}
              />
            ))}
          </nav>
          <div className="hidden min-[900px]:block shrink-0">
            <Button text={ctaButton.text} href={ctaButton.href} variant="primary" animate={false} className="text-xs lg:text-sm px-3 lg:px-4 py-2 whitespace-nowrap" />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 min-[900px]:hidden">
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
              className="w-full"
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarInline;

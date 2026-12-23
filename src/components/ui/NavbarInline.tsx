import { useState, useRef, useEffect } from "react";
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
      className={`relative py-1 text-[1.0625rem] min-[1600px]:text-[1.125rem] font-medium tracking-tight transition-colors duration-200 inline-flex items-center whitespace-nowrap shrink-0 ${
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
  const [shouldUseHamburger, setShouldUseHamburger] = useState(false);
  const handleLogoClick = useButtonClick("/");
  const barRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkFit = () => {
      if (!barRef.current || !measureRef.current) return;
      const availableWidth = barRef.current.clientWidth;
      const requiredWidth = measureRef.current.scrollWidth;
      const isNarrow = window.innerWidth < 768;
      const isOverflowing = requiredWidth + 16 > availableWidth;
      setShouldUseHamburger(isNarrow || isOverflowing);
    };

    checkFit();
    const observer = new ResizeObserver(checkFit);
    if (barRef.current) observer.observe(barRef.current);
    if (measureRef.current) observer.observe(measureRef.current);
    window.addEventListener("resize", checkFit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkFit);
    };
  }, [navItems, logo, ctaButton, logoImage]);

  return (
    <nav
      data-section="navbar"
      className="fixed z-[100] top-4 left-1/2 -translate-x-1/2 w-content-width max-w-[calc(100%-2rem)]"
    >
      {/* Off-DOM measuring element to calculate required inline width without causing render loops */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className="absolute top-0 left-0 invisible pointer-events-none opacity-0 flex items-center justify-between px-5 md:px-6 py-3 md:py-3.5 w-max max-w-none whitespace-nowrap -z-50"
      >
        <div className="flex items-center shrink-0">
          {logoImage ? (
            <div className="h-[2.75rem] md:h-[3.5rem] flex items-center shrink-0">
              <img
                src={logoImage}
                alt="Stillwater Orthodontics"
                className="h-[2.75rem] md:h-[3.5rem] w-auto object-contain shrink-0"
              />
            </div>
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-primary-cta inline-block" />
          )}
          {logo && logo.trim() ? (
            <span className="font-extrabold tracking-wider text-base md:text-lg ml-2">{logo}</span>
          ) : null}
        </div>

        <div className="flex items-center justify-center gap-[1.75rem] min-[1600px]:gap-[2.25rem] mx-[2rem] min-w-0 flex-nowrap shrink-0">
          {navItems.map((item) => (
            <span
              key={item.name}
              className="py-1 text-[1.0625rem] min-[1600px]:text-[1.125rem] font-medium tracking-tight whitespace-nowrap"
            >
              {item.name}
            </span>
          ))}
        </div>

        <div className="shrink-0">
          <span className="inline-block text-[1.0625rem] min-[1600px]:text-[1.125rem] px-6 py-2.5 whitespace-nowrap primary-button rounded font-medium">
            {ctaButton.text}
          </span>
        </div>
      </div>

      <div
        ref={barRef}
        className="flex items-center justify-between px-5 md:px-6 py-3 md:py-3.5 card rounded relative w-full min-w-0"
      >
        {/* Brand Logo Anchor */}
        <a
          href="/"
          onClick={handleLogoClick}
          className="pl-0 text-base font-bold tracking-tight text-foreground flex items-center gap-2 shrink-0 group relative z-20"
        >
          {logoImage ? (
            <div className="h-[2.75rem] md:h-[3.5rem] flex items-center shrink-0">
              <img
                src={logoImage}
                alt="Stillwater Orthodontics"
                className="h-[2.75rem] md:h-[3.5rem] w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105 filter drop-shadow-sm z-30"
              />
            </div>
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-primary-cta inline-block" />
          )}
          {logo && logo.trim() ? (
            <span className="font-extrabold tracking-wider text-base md:text-lg">{logo}</span>
          ) : null}
        </a>

        {/* Centralized Navigation Menu */}
        {!shouldUseHamburger && (
          <nav className="flex items-center justify-center gap-[1.75rem] min-[1600px]:gap-[2.25rem] flex-1 mx-[2rem] min-w-0 flex-nowrap z-10 overflow-hidden">
            {navItems.map((item) => (
              <NavItem
                key={item.name}
                name={item.name}
                href={item.href}
              />
            ))}
          </nav>
        )}

        {/* Action Button */}
        {!shouldUseHamburger && (
          <div className="shrink-0 z-20">
            <Button
              text={ctaButton.text}
              href={ctaButton.href}
              variant="primary"
              animate={false}
              className="text-[1.0625rem] min-[1600px]:text-[1.125rem] font-medium whitespace-nowrap"
            />
          </div>
        )}

        {/* Mobile / Overflow Hamburger Menu Button */}
        {shouldUseHamburger && (
          <div className="flex items-center gap-2 z-20">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-foreground hover:text-primary-cta rounded transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        )}
      </div>

      {/* Mobile / Overflow Dropdown Menu */}
      {shouldUseHamburger && mobileMenuOpen && (
        <div className="mt-2 p-5 rounded card flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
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
          <div className="pt-3 border-t border-border/30">
            <Button
              text={ctaButton.text}
              href={ctaButton.href}
              variant="primary"
              animate={false}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-[1.0625rem] py-2.5"
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarInline;

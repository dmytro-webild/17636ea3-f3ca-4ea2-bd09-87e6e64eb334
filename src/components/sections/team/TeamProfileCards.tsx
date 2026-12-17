import { useState } from "react";
import { BadgeCheck, ChevronDown, GraduationCap, Award, X } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import GridOrCarousel from "@/components/ui/GridOrCarousel";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useButtonClick } from "@/hooks/useButtonClick";

type TeamItem = {
  title: string;
  role?: string;
  description: string;
  bio?: string;
  education?: string;
  specialties?: string[];
  avatarSrc: string;
  buttonText: string;
  buttonHref?: string;
  buttonOnClick?: () => void;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const ProfileCard = ({
  item,
  index,
  isOpen,
  onToggleBio,
}: {
  item: TeamItem;
  index: number;
  isOpen: boolean;
  onToggleBio: (index: number) => void;
}) => {
  const handleClick = useButtonClick(item.buttonHref, item.buttonOnClick);

  return (
    <div className="group relative overflow-hidden aspect-5/6 rounded border border-border/40 shadow-sm">
      <ImageOrVideo imageSrc={item.imageSrc} videoSrc={item.videoSrc} className="absolute inset-0" />

      {/* Buttons Overlay */}
      <div className="absolute top-3 right-3 xl:top-4 xl:right-4 z-20 flex flex-col items-end gap-2">
        <a
          href={item.buttonHref}
          onClick={handleClick}
          className="px-3 py-1 text-sm primary-button text-primary-cta-text rounded cursor-pointer shadow-sm"
        >
          {item.buttonText}
        </a>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleBio(index);
          }}
          className={`px-3 py-1 text-xs rounded font-medium cursor-pointer flex items-center gap-1.5 shadow-md transition-all duration-200 ${
            isOpen
              ? "bg-primary-cta text-primary-cta-text"
              : "bg-background/90 hover:bg-background text-foreground backdrop-blur-md border border-border/80"
          }`}
          aria-expanded={isOpen}
          title="Toggle doctor biography"
        >
          <span>{isOpen ? "Close Bio" : "Read Bio"}</span>
          <ChevronDown className={`size-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div className="absolute -inset-x-px -bottom-px h-2/5 backdrop-blur-xl mask-fade-top-overlay" aria-hidden="true" />

      <div className="absolute inset-x-3 bottom-3 2xl:inset-x-4 2xl:bottom-4 z-10">
        <div className="relative flex flex-col gap-1 md:gap-0 md:group-hover:gap-1 p-3 2xl:p-4 transition-all duration-400">
          <div className="absolute inset-0 -z-10 card rounded translate-y-0 opacity-100 md:translate-y-full md:opacity-0 transition-all duration-400 ease-out md:group-hover:translate-y-0 md:group-hover:opacity-100" />

          <div className="flex items-center gap-2">
            <div className="size-8 shrink-0 overflow-hidden rounded secondary-button">
              <img src={item.avatarSrc} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="truncate">
              <h3 className="text-xl font-semibold leading-snug truncate text-foreground md:text-white transition-colors duration-400 md:group-hover:text-foreground flex items-center gap-1.5">
                {item.title}
                <BadgeCheck className="size-4 shrink-0 text-foreground md:text-background transition-colors duration-400 md:group-hover:text-foreground inline" strokeWidth={2} />
              </h3>
            </div>
          </div>

          <div className="grid grid-rows-[1fr] md:grid-rows-[0fr] transition-all duration-400 ease-out md:group-hover:grid-rows-[1fr]">
            <p className="overflow-hidden text-sm leading-snug text-foreground/90 opacity-100 md:opacity-0 transition-opacity duration-400 md:group-hover:opacity-100 mt-1">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamProfileCards = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  items,
  textAnimation,
}: {
  tag: string;
  title: string;
  description: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  items: TeamItem[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
}) => {
  const [openBioIndex, setOpenBioIndex] = useState<number | null>(null);

  const toggleBio = (index: number) => {
    setOpenBioIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section aria-label="Team section" className="py-20">
      <div className="flex flex-col gap-8 md:gap-10">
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
              {primaryButton && <Button text={primaryButton.text} href={primaryButton.href} variant="primary" />}
              {secondaryButton && <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary" animationDelay={0.1} />}
            </div>
          )}
        </div>

        <ScrollReveal variant="slide-up">
          <GridOrCarousel>
            {items.map((item, idx) => (
              <ProfileCard
                key={item.title}
                item={item}
                index={idx}
                isOpen={openBioIndex === idx}
                onToggleBio={toggleBio}
              />
            ))}
          </GridOrCarousel>
        </ScrollReveal>

        {/* 3 Clickable Dropdown Option Selector & Biography Panel */}
        <div className="w-content-width mx-auto">
          <div className="card rounded-xl p-5 border border-border shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/60">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary-cta/10 text-primary-cta">
                  <GraduationCap className="size-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Doctor Biographies
                  </h3>
                  <p className="text-xs md:text-sm text-foreground/70">
                    Click a doctor below or use the dropdown to read their full clinical biography.
                  </p>
                </div>
              </div>

              {/* Dropdown Menu Select */}
              <div className="relative min-w-[240px]">
                <select
                  value={openBioIndex !== null ? openBioIndex : ""}
                  onChange={(e) => setOpenBioIndex(e.target.value === "" ? null : Number(e.target.value))}
                  className="w-full appearance-none bg-background text-foreground border border-border rounded-lg px-3.5 py-2 pr-9 text-sm font-medium cursor-pointer shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-cta"
                  aria-label="Select Doctor Biography"
                >
                  <option value="">-- Choose Doctor Biography --</option>
                  {items.map((item, idx) => (
                    <option key={idx} value={idx}>
                      {item.title} {item.role ? `(${item.role})` : ""}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-foreground/60 pointer-events-none" />
              </div>
            </div>

            {/* 3 Clickable Dropdown Option Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
              {items.map((item, idx) => {
                const isOpen = openBioIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleBio(idx)}
                    className={`flex items-center justify-between p-3.5 rounded-lg border text-left transition-all duration-200 cursor-pointer ${
                      isOpen
                        ? "bg-primary-cta/10 border-primary-cta text-foreground font-semibold shadow-sm"
                        : "bg-background/60 hover:bg-background border-border text-foreground/80 hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="size-8 rounded-full overflow-hidden shrink-0 border border-border">
                        <img src={item.avatarSrc} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-semibold truncate">{item.title}</p>
                        <p className="text-xs text-foreground/60 truncate">{item.role || "Orthodontic Specialist"}</p>
                      </div>
                    </div>
                    <ChevronDown className={`size-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-primary-cta" : "text-foreground/50"}`} />
                  </button>
                );
              })}
            </div>

            {/* Expandable Biography Content Area */}
            {openBioIndex !== null && items[openBioIndex] && (
              <div className="mt-4 p-5 rounded-lg bg-background border border-border/80 transition-all duration-300 animate-in fade-in">
                <div className="flex flex-col md:flex-row gap-5 items-start">
                  <div className="size-20 md:size-24 rounded-xl overflow-hidden shrink-0 border border-border shadow-sm">
                    <img src={items[openBioIndex].avatarSrc} alt={items[openBioIndex].title} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
                          {items[openBioIndex].title}
                          <BadgeCheck className="size-5 text-primary-cta inline" />
                        </h4>
                        {items[openBioIndex].role && (
                          <p className="text-sm font-medium text-primary-cta">{items[openBioIndex].role}</p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setOpenBioIndex(null)}
                        className="text-xs text-foreground/60 hover:text-foreground px-2.5 py-1 rounded bg-secondary-button cursor-pointer flex items-center gap-1 border border-border"
                      >
                        <span>Close</span>
                        <X className="size-3.5" />
                      </button>
                    </div>

                    {items[openBioIndex].education && (
                      <p className="text-xs font-semibold tracking-wide uppercase text-foreground/70 flex items-center gap-1.5">
                        <Award className="size-3.5 text-primary-cta inline" />
                        <span>{items[openBioIndex].education}</span>
                      </p>
                    )}

                    <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
                      {items[openBioIndex].bio || items[openBioIndex].description}
                    </p>

                    {items[openBioIndex].specialties && items[openBioIndex].specialties.length > 0 && (
                      <div className="pt-2 flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-foreground/60">Key Specialties:</span>
                        {items[openBioIndex].specialties.map((spec, sIdx) => (
                          <span key={sIdx} className="px-2.5 py-0.5 text-xs rounded-full bg-secondary-button text-foreground font-medium border border-border">
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamProfileCards;

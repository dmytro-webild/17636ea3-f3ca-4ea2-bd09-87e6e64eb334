import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { Calendar, Clock, Sparkles, ShieldCheck } from "lucide-react";

export default function TrustStrip() {
  return (
    <section aria-label="Saturday Hours Announcement" className="py-4 md:py-6">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up">
          <div className="card rounded p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 md:gap-8">
            {/* Left Column: Badge, Main Heading, Sub-heading, and Benefit Tags */}
            <div className="max-w-2xl flex flex-col gap-3 md:gap-4">
              <div className="px-3 py-1 text-xs sm:text-sm card rounded w-fit font-semibold text-primary-cta flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-cta opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-cta" />
                </span>
                <Calendar className="w-4 h-4 text-primary-cta" />
                <span>Weekend Availability Update</span>
              </div>

              <div className="flex flex-col gap-1">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground leading-tight">
                  Open Saturdays!
                </h2>
                <p className="text-xl sm:text-2xl font-medium text-primary-cta tracking-wide">
                  By appointment only
                </p>
              </div>

              <p className="text-foreground/80 text-base sm:text-lg leading-snug max-w-xl text-balance">
                We know weekday schedules are busy. Reserve a dedicated weekend slot for your orthodontic care and 3D digital consultation.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <div className="card rounded px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary-cta" />
                  <span>Saturday Hours: 8 AM – 2 PM</span>
                </div>
                <div className="card rounded px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary-cta" />
                  <span>Complimentary 3D Scan</span>
                </div>
                <div className="card rounded px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary-cta" />
                  <span>Zero Waiting Time</span>
                </div>
              </div>
            </div>

            {/* Right Column / Call to Action Button */}
            <div className="w-full lg:w-auto shrink-0 flex flex-col items-start lg:items-end justify-center gap-3">
              <Button text="Book Your Saturday Slot" href="/contact" variant="primary" />
              <span className="text-xs text-foreground/70 font-medium">
                Limited weekend appointments available
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}


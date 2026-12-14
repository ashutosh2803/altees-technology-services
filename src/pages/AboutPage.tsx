import { ABOUT_CTA_DESCRIPTION } from "../data/about";
import { AboutContent } from "../components/sections/AboutContent";
import { CtaSection } from "../components/sections/CtaSection";
import { PageHero } from "../components/sections/PageHero";
import { WhyChooseUs } from "../WhyChooseUs";
import type { PageEntry } from "../types/page";

export function AboutPage() {
  return (
    <div className="site-about">
      <PageHero
        label="Home"
        title="About Us"
        subtitle="Your IT Security & Support Systems Experts"
      />
      <AboutContent />
      <WhyChooseUs />
      <CtaSection description={ABOUT_CTA_DESCRIPTION} />
    </div>
  );
}

export const pageEntry: PageEntry = {
  path: "/about",
  meta: {
    title: "About Altees Technology Services",
    description:
      "Your IT Security & Support Systems Experts. Trusted partner for cyber security solutions in Madhapur, Hyderabad.",
    keywords: [
      "about",
      "company",
      "team",
      "it experts",
      "cyber security",
      "madhapur",
      "hyderabad",
    ],
    type: "page",
  },
  Component: AboutPage,
};

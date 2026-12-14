import { CtaSection } from "../components/sections/CtaSection";
import { Hero } from "../components/sections/Hero";
import { Methodology } from "../components/sections/Methodology";
import { Partners } from "../components/sections/Partners";
// import { Reviews } from "../components/sections/Reviews";
import { ServicesOverview } from "../components/sections/ServicesOverview";
import type { PageEntry } from "../types/page";

export function HomePage() {
  return (
    <div className="site-home">
      <Hero />
      <ServicesOverview />
      <Methodology />
      <Partners />
      {/* <Reviews /> */}
      <CtaSection />
    </div>
  );
}

export const pageEntry: PageEntry = {
  path: "/",
  meta: {
    title: "Welcome to Altees Technology Services",
    description:
      "IT services and cyber security in Madhapur, Hyderabad, Telangana. We keep businesses protected, supported, and running without drama.",
    keywords: [
      "home",
      "it security",
      "managed services",
      "cyber security",
      "madhapur",
      "hyderabad",
      "altees technology services",
    ],
    type: "page",
  },
  Component: HomePage,
};

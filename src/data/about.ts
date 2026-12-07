import type { LucideIcon } from "lucide-react";
import { Briefcase, FileText, KeyRound, UserRound } from "lucide-react";

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const CEO_MESSAGE =
  "Welcome to Altees Technology Services. We started with a clear goal: to turn business challenges into technology transformation and digitalization solutions without unnecessary complexity. Every day, our team works to deliver AI-based solutions across digitalization, security, cloud migration, and transformation, backed by accountability and long-term partnership. Thank you for trusting us with your goals — we are excited to build what comes next together.";

export const CEO_BIO =
  "ORSU Lingaiah is the Chief Executive Officer of Altees Technology Services, leading company strategy, growth, and execution. With 20+ years of experience across Banking, Healthcare, Telecom, and E-commerce, he focuses on turning complex challenges into scalable solutions for clients. Prior to Altees Technology Services, ORSU Lingaiah held leadership roles at United Bank of Switzerland, Franklin Templeton, and Capgemini Technology Services, building high-performing teams centered on reliability, innovation, and measurable outcomes.";

export const DIRECTOR_BIO =
  "DSVLN Murthy is the Director of Technology and Solutions at Altees Technology Services, leading technology strategy, execution, and delivery. With 18+ years of experience across delivery and practice, he focuses on engineering and delivery of complex, scalable solutions for clients. Prior to Altees Technology Services, DSVLN Murthy held leadership roles at State Government of Telangana (TGIIC), building a high-performing industrial infrastructure innovation hub for good governance and technology support.";

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: "01",
    title: "Expert Team",
    description:
      "Our highly skilled professionals bring a wealth of knowledge and experience to the table, ensuring your business receives top-notch IT services and cyber security solutions.",
    icon: UserRound,
  },
  {
    number: "02",
    title: "Tailored Solutions",
    description:
      "We understand that every business is unique. Our solutions are customized to fit your specific requirements, enabling you to achieve your goals effectively.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Cutting-Edge Technology",
    description:
      "Stay ahead of the curve with our use of the latest technologies and best industry practices, ensuring your business stays competitive in the digital landscape.",
    icon: Briefcase,
  },
  {
    number: "04",
    title: "Trusted Partner",
    description:
      "Our track record of successful projects and satisfied clients makes us a reliable and trustworthy partner for all your IT and cyber security needs.",
    icon: KeyRound,
  },
];

export const ABOUT_CTA_DESCRIPTION =
  "Altees Technology Services enables your organization to gain a competitive advantage by focusing on your business goals instead of being in the mire of cyber security and IT environment management. Contact Altees Technology Services today to discover how we deliver the best solutions.";

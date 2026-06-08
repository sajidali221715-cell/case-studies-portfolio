import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ResponsiveTable, Section } from "./ui";

type StackRow = {
  layer: string;
  technology: string;
  purpose: string;
};

const rows: StackRow[] = [
  { layer: "Frontend", technology: "Next.js 15, TypeScript, Tailwind CSS, Framer Motion", purpose: "Portfolio case study UI, animations, responsiveness, and component architecture." },
  { layer: "Backend", technology: "Node.js / REST APIs", purpose: "Business logic, service endpoints, and mobile data exchange." },
  { layer: "Database", technology: "SQL / NoSQL ready", purpose: "User data, transactions, reports, and operational records." },
  { layer: "Authentication", technology: "JWT / Session-based Auth", purpose: "Secure account access and protected user workflows." },
  { layer: "Payments", technology: "Payment Gateway Integration", purpose: "Transaction processing and future monetization support." },
  { layer: "Hosting", technology: "Vercel / Cloud Hosting", purpose: "Fast deployment, SEO support, and production-ready delivery." }
];

export default function TechStack() {
  return (
    <Section id="tech-stack">
      <SectionHeading
        eyebrow="Section 09"
        title="Tech Stack"
        description="The selected stack supports fast interface delivery, maintainable TypeScript components, and scalable app workflows."
      />
      <Reveal>
        <ResponsiveTable
          columns={[
            { key: "layer", label: "Layer" },
            { key: "technology", label: "Technology" },
            { key: "purpose", label: "Purpose" }
          ]}
          rows={rows}
        />
      </Reveal>
    </Section>
  );
}

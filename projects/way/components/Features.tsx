import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ResponsiveTable, Section } from "./ui";

type FeatureRow = {
  feature: string;
  description: string;
  businessValue: string;
};

const rows: FeatureRow[] = [
  {
    feature: "Authentication",
    description: "Secure login and account access for verified users.",
    businessValue: "Protects user data and builds trust."
  },
  {
    feature: "User Profiles",
    description: "Personalized profile data, preferences, and account status.",
    businessValue: "Improves retention and enables tailored services."
  },
  {
    feature: "Dashboard",
    description: "Centralized view of key actions, metrics, and updates.",
    businessValue: "Reduces operational confusion and speeds decisions."
  },
  {
    feature: "Notifications",
    description: "Status alerts, activity updates, and important reminders.",
    businessValue: "Keeps users engaged and reduces support dependency."
  },
  {
    feature: "Payments",
    description: "Payment-ready flow for transactions and receipts.",
    businessValue: "Supports monetization and scalable revenue tracking."
  },
  {
    feature: "Messaging",
    description: "Communication channel between users and service teams.",
    businessValue: "Improves response time and customer satisfaction."
  },
  {
    feature: "Events",
    description: "Event or activity modules for time-based product workflows.",
    businessValue: "Creates structure for bookings, updates, and participation."
  },
  {
    feature: "Reports",
    description: "Actionable summaries for users, admins, and stakeholders.",
    businessValue: "Enables performance tracking and business analysis."
  }
];

export default function Features() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="Section 05"
        title="Product Features"
        description="A feature-to-value breakdown showing how each module contributes to the product and business goals."
      />
      <Reveal>
        <ResponsiveTable
          columns={[
            { key: "feature", label: "Feature" },
            { key: "description", label: "Description" },
            { key: "businessValue", label: "Business Value" }
          ]}
          rows={rows}
        />
      </Reveal>
    </Section>
  );
}

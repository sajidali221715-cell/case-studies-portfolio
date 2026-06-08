import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ResponsiveTable, Section } from "./ui";

type OverviewRow = {
  projectName: string;
  industry: string;
  platform: string;
  targetUsers: string;
  duration: string;
  role: string;
  teamSize: string;
  status: string;
};

const rows: OverviewRow[] = [
  {
    projectName: "Only Way Mobile App",
    industry: "Digital Services",
    platform: "Android / iOS Ready",
    targetUsers: "Customers, operators, and admins",
    duration: "12 weeks",
    role: "Product Designer & Frontend Developer",
    teamSize: "Solo / Small Team",
    status: "Production-ready portfolio build"
  }
];

export default function Overview() {
  return (
    <Section id="overview">
      <SectionHeading
        eyebrow="Section 02"
        title="Project Overview"
        description="A concise product snapshot showing business context, delivery scope, and ownership."
      />
      <Reveal>
        <ResponsiveTable
          columns={[
            { key: "projectName", label: "Project Name" },
            { key: "industry", label: "Industry" },
            { key: "platform", label: "Platform" },
            { key: "targetUsers", label: "Target Users" },
            { key: "duration", label: "Duration" },
            { key: "role", label: "Role" },
            { key: "teamSize", label: "Team Size" },
            { key: "status", label: "Status" }
          ]}
          rows={rows}
        />
      </Reveal>
    </Section>
  );
}

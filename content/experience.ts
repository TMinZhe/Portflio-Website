import { todo, type Experience } from "./types";

/**
 * Newest first. Contributions are limited to what the owner has described.
 * Which projects came from a role is stored on the project (`experience`),
 * not here. Unknown facts stay as todo() and are not rendered.
 */
export const experience: Experience[] = [
  {
    slug: "unistop-tech",
    status: "published",
    organisation: "Unistop Tech Pte. Ltd.",
    role: "AI Engineer",
    start: "2026-05",
    end: "present",
    summary: "Developing inventory management and applied AI solutions for retail operations.",
    context: todo("What Unistop Tech does, at a high level, and which team you joined"),
    responsibilities: [todo("Your main responsibilities, one outcome-oriented line each")],
    contributions: [
      {
        title: "Inventory & Retail Operations Platform",
        work: "Wrote about two-thirds of the production platform behind warehouse stock, replenishment, purchasing and reporting for 13 automated stores, working with one other engineer. My parts include exactly-once stock delivery to offline stores, the stockout-corrected forecast and FIFO cost-of-goods reporting.",
        technologies: ["React", "Node.js", "Express", "MySQL"],
        project: "inventory-replenishment",
      },
      {
        title: "AI Operations Assistant",
        work: "As sole developer, built and deployed a self-hosted AI assistant that operations staff use daily. A local language model reads each question; deterministic Python and SQL calculate the answer. The project involves collaboration with Intel engineers.",
        technologies: ["Python", "Qwen3-30B-A3B", "OpenVINO", "Open WebUI"],
        project: "ai-operations-assistant",
      },
      {
        title: "Context-Aware Digital Advertising",
        work: "Developing, with collaboration from Intel engineers, a computer-vision system that would let digital signage choose advertisements from pedestrian movement and estimated audience characteristics. In development: the vision side is being built; pace estimation and ad selection are being designed.",
        project: "context-aware-advertising",
      },
    ],
    technologies: ["React", "Node.js", "Express", "MySQL", "SQL", "Python", "OpenVINO", "Qwen3-30B-A3B", "Open WebUI", todo("Computer-vision stack — confirm")],
    lessonsHeading: "How I got here",
    lessons: [
      "When I joined Unistop Tech in May 2026, I didn't understand the system I'd walked into. There were servers in the office, a small computer in every store, networks that dropped in and out, and a database behind each machine. For the first few weeks I connected to stores one by one over SSH and asked my mentors a lot of questions.",
      "The stores taught me more than the code did at first. I helped open new ones, and two problems stuck with me. At one store, payments went through at the terminal but the confirmation never reached our system. At another, the touchscreen registered taps in the wrong place. Neither fix was big, but until each one was done, customers couldn't buy anything.",
      "Then I tried to alert head office when a store went offline. My first version had the office ping each store on a timer, and it kept raising false alarms. The stores connect over mobile SIM cards and their addresses change, so a store that was working fine would look dead. I'd assumed the network would behave, and it didn't. I rebuilt it so each store checks in by itself every 15 minutes, and the office only worries when a check-in is missing. That was the first time I designed around how the network actually behaves, and most of this platform follows from it.",
      "My first try at restocking advice was a Python engine behind an AI assistant. It agreed with the operations team's own plans about 85% of the time, and I was pleased with that until I looked at where it disagreed. Some of the gap wasn't my logic. Warehouse records were missing, products weren't in the master list, and supplier lead times had never been entered. Correct code on bad data still gives a bad answer, and fixing it meant sitting down with the people who ran the stores.",
      "All of that went into this platform. Another engineer and I designed it together from scratch, arguing over which database should hold the truth and what should happen when a store disappears. It expects stores to go offline, it tells people how old their data is, and a month's profit stays the same after the books close.",
      "I'd built things for real users before, but never something a whole team plans its work around. Knowing it keeps working when a store goes quiet is the part I'm proudest of.",
    ],
    outcomes: [
      { kind: "scope", eyebrow: "Scope", value: "13", label: "automated stores operated from the inventory platform" },
      { kind: "scope", eyebrow: "Deployments", value: "3", label: "live stores brought online, including fixing payment confirmation and touchscreen calibration on site" },
      { kind: "measured", eyebrow: "Forecast accuracy", value: "~85%", label: "agreement between my top-up engine and the operations team's manual restocking plans" },
      { kind: "capability", eyebrow: "Monitoring", value: "15 min", label: "maximum time before head office is alerted that a store has gone offline, after I rebuilt detection from polling to store check-ins" },
      { kind: "measured", eyebrow: "Reliability", value: "14,807", label: "sync cycles completed over 106 days, with stock kept correct while ~25% of store syncs failed" },
      { kind: "measured", eyebrow: "Quality", value: "90", label: "automated tests passing across the platform and sync service" },
      { kind: "capability", eyebrow: "Access control", value: "39", label: "fine-grained permissions enforced by the API" },
      { kind: "capability", eyebrow: "Data", value: "On-premise", label: "AI assistant running on a local language model, so sales and inventory data never leave company hardware" },
    ],
    gallery: [],
  },
  {
    slug: "8pi-bizsolutions",
    status: "published",
    organisation: "8pi BizSolutions",
    role: "Software Developer",
    start: "2025-12",
    end: "present",
    summary: "Developing enterprise risk management applications and workflow automation.",
    context: todo("One line on 8pi BizSolutions and the client engagement"),
    responsibilities: [todo("Your main responsibilities")],
    contributions: [
      {
        title: "Enterprise Risk Management Platform",
        work: "Sole developer of a Power Apps application for a corporate client in real estate: risk register and scoring, controls and mitigation, delegation, multi-stage approvals, field-level audit trail and quarterly history.",
        technologies: ["Power Apps", "Power Fx", "SharePoint"],
        project: "enterprise-risk-management",
      },
      {
        title: "Review notifications",
        work: "Review releases and reminders sent from the app through the Office 365 Outlook connector.",
        technologies: ["Office 365 Outlook"],
        project: "enterprise-risk-management",
      },
      {
        title: "Reporting",
        work: "Risk reporting with a Power BI semantic model (DAX, Power Query) and Excel/VBA reports.",
        technologies: ["Power BI", "Excel VBA"],
      },
    ],
    technologies: ["Power Apps", "Power Fx", "SharePoint", "Office 365 Outlook", "Power BI", "Excel VBA"],
    lessons: [],
    outcomes: [],
    gallery: [],
  },
  {
    slug: "collins-aerospace",
    status: "published",
    organisation: "Collins Aerospace",
    role: "Quality Intern",
    start: "2023-06",
    end: "2023-12",
    summary: "Developed software to improve quality inspection and inventory workflows.",
    context: todo("Which site and team, and what the quality function does"),
    responsibilities: [],
    contributions: [
      {
        title: "Inspection monitoring",
        work: "Built quality-inspection monitoring with Python and SQL.",
        technologies: ["Python", "SQL"],
      },
      {
        title: "Inventory automation",
        work: "Automated an inventory workflow integrated with Outlook.",
        technologies: ["Outlook"],
      },
      {
        title: "Paper workflow digitisation",
        work: "Digitised paper-based workflows.",
      },
    ],
    technologies: ["Python", "SQL", "Outlook"],
    lessons: [],
    outcomes: [],
    gallery: [],
  },
];

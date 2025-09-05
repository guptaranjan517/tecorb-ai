import MultiAgentUIToolPage from "components/pages/MultiAgentUiTool";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multi-Agent UI Tool | Intelligent No-Code AI Workflows | Tecorb",
  description:
    "Intelligent Agent-Based Automation: No-Code AI Workflows for Scalable Business Systems. Build powerful AI workflows without writing a single line of code.",
  keywords:
    "No-Code AI, Multi-Agent System, AI Workflow, Intelligent Automation, Business Automation, AI Integration",
  openGraph: {
    title: "Multi-Agent UI Tool | Intelligent No-Code AI Workflows | Tecorb",
    description:
      "Build intelligent AI workflows through a visual drag-and-drop interface. Connect agents and modules to automate complex business processes.",
    type: "website",
    url: "https://yourwebsite.com/multi-agent-ui-tool", // Optional: Add the actual URL for the page
    images: [
      {
        url: "https://yourwebsite.com/path/to/your-image.jpg", // Optional: Add an image URL for social media
        alt: "Multi-Agent UI Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Multi-Agent UI Tool | Intelligent No-Code AI Workflows | Tecorb",
    description:
      "Build intelligent AI workflows through a visual drag-and-drop interface. Connect agents and modules to automate complex business processes.",
    images: ["https://yourwebsite.com/path/to/your-image.jpg"], // Optional: Add an image URL for Twitter
  },
};

const MultiAgentUITool = () => {
  return (
    <>
      <MultiAgentUIToolPage />
    </>
  );
};

export default MultiAgentUITool;

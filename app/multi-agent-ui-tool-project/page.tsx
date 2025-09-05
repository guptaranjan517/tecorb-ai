import MultiAgentUIToolProjectPage from "components/pages/MultiAgentUiToolProject";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multi-Agent UI Tool Project | Interactive Demo | Tecorb",
  description:
    "Experience our Multi-Agent UI Tool - Visual No-Code Workflow Builder with AI/LLM Integration. Create intelligent automation workflows through drag-and-drop interface.",
  keywords:
    "Multi-Agent System, No-Code Workflow, AI Automation, Visual Builder, Workflow Automation, Agent-Based System, React Flow, Drag and Drop",
  openGraph: {
    title: "Multi-Agent UI Tool Project | Interactive Demo | Tecorb",
    description:
      "Experience our Multi-Agent UI Tool - Create intelligent automation workflows through drag-and-drop interface.",
    type: "website",
    url: "https://yourwebsite.com/multi-agent-ui-tool-project", // Replace with actual URL
    images: [
      {
        url: "https://yourwebsite.com/path/to/your-image.jpg", // Replace with actual image URL
        alt: "Multi-Agent UI Tool Project Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Multi-Agent UI Tool Project | Interactive Demo | Tecorb",
    description:
      "Experience our Multi-Agent UI Tool - Create intelligent automation workflows through drag-and-drop interface.",
    images: ["https://yourwebsite.com/path/to/your-image.jpg"], // Replace with actual image URL
  },
};

const MultiAgentUIToolProject = () => {
  return (
    <>
      <MultiAgentUIToolProjectPage />
    </>
  );
};

export default MultiAgentUIToolProject;

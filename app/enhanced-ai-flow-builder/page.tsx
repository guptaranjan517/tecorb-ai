"use client";
import EnhancedAIFlowBuilder from "components/EnhancedAIFlowBuilder";
import { ReactFlowProvider } from "@xyflow/react";
import { Metadata } from "next";
import React from "react";
import { Helmet } from "react-helmet";

// export const metadata: Metadata = {
//   title: "Enhanced AI Flow Builder | Visual No-Code Workflow Canvas | Tecorb",
//   description:
//     "Build intelligent AI workflows with our enhanced visual no-code builder. Create custom automation flows with drag-and-drop interface, real-time execution, and advanced node management.",
//   keywords:
//     "AI Flow Builder, Visual Workflow Builder, No-Code Automation, Drag Drop Interface, AI Workflow Canvas, LLM Integration, Workflow Automation, Multi-Agent System",
//   openGraph: {
//     title: "Enhanced AI Flow Builder | Visual No-Code Workflow Canvas | Tecorb",
//     description:
//       "Build intelligent AI workflows with enhanced visual no-code builder featuring advanced canvas, properties panel, and real-time execution.",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Enhanced AI Flow Builder | Visual No-Code Workflow Canvas | Tecorb",
//     description:
//       "Build intelligent AI workflows with enhanced visual no-code builder.",
//   },
// };

const EnhancedAIFlowBuilderPage = () => {
  return (
    <div className="h-screen w-full overflow-hidden">
      <ReactFlowProvider>
        <EnhancedAIFlowBuilder />
      </ReactFlowProvider>
    </div>
  );
};

export default EnhancedAIFlowBuilderPage;

"use client";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Database, MessageSquare, Star, Upload, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
const flowSteps = [
  {
    id: 1,
    title: "Uploading Information (Admin Side)",
    icon: Upload,
    description:
      "The system starts when an admin uploads important documents (like PDFs). These documents contain all the knowledge the AI will use to answer questions. Admins can update, delete, or add new documents anytime. They also have tools to monitor chats and step in if needed.",
  },
  {
    id: 2,
    title: "Visitors Start Chatting",
    icon: MessageSquare,
    description:
      "A visitor opens the website and sees a chat box. They can type their question just like they would in a conversation. The AI reads the question and looks into the documents to find the best answer. Then, it replies instantly in a natural, human-like way.",
  },
  {
    id: 3,
    title: "Give Feedback",
    icon: Star,
    description:
      "After receiving an answer, the visitor can rate the response (e.g., 1 to 5 stars). This feedback helps the AI learn and improve future responses automatically.",
  },
  {
    id: 4,
    title: "Ask for a Human",
    icon: Users,
    description:
      "If the visitor feels the AI isn't helpful, they can click a button like 'Talk to a Human.' This sends a request to an admin. The admin can then join the chat and continue the conversation personally.",
  },
  {
    id: 5,
    title: "What Happens in the Background",
    icon: Database,
    description:
      "The system remembers all conversations so admins can review them later. It also shows helpful details like where the answer came from (which document, which section). Over time, the system keeps learning and gives better answers.",
  },
];

const FlowSteps = () => {
  const { push } = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold text-center mb-8 text-tecorb-purple">
        How It Works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {flowSteps.map((step, index) => (
          <Card
            key={step.id}
            className={`bg-zinc-800/50 border-zinc-700 cursor-pointer transition-all duration-300 ${
              currentStep === step.id
                ? "ring-2 ring-tecorb-purple bg-zinc-800/80"
                : "hover:bg-zinc-800/70"
            }`}
            onClick={() => setCurrentStep(step.id)}
          >
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3">
                  <step.icon className="h-5 w-5 text-tecorb-purple" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Step {step.id}</div>
                  <div className="text-sm text-white">{step.title}</div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-300">{step.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default FlowSteps;

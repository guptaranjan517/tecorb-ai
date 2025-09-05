import { Button } from "components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const TutorBasedLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <Link
            href="/projects"
            className="inline-flex items-center text-tecorb-purple hover:text-tecorb-purple/80"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Link>

          <Link href="/admin-login">
            <Button
              variant="outline"
              className="border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple/10"
            >
              Admin Login
            </Button>
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            AI Teacher 24x7: Conversational AI Flow for Course-Based Learning
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-tecorb-purple to-tecorb-blue mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Advanced AI-powered conversational tutoring system with RAG, MCP
            integration, and intelligent teacher dashboard controls for EdTech
            platforms.
          </p>
        </div>

        {children}
      </div>
    </div>
  );
};

export default TutorBasedLayout;

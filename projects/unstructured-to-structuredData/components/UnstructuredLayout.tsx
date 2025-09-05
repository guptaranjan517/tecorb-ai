"use client";
import { Button } from "components/ui/button";
import { ArrowLeft, Shield } from "lucide-react";
import { useRouter } from "next/navigation";

const RagsLayout = ({ children }: { children: React.ReactNode }) => {
  const { push } = useRouter();

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <Button
            variant="ghost"
            className="text-tecorb-purple hover:text-tecorb-purple/80"
            onClick={() => push("/projects")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Button>

          <Button
            variant="outline"
            className="border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple hover:text-white"
            onClick={() => push("/admin-login")}
          >
            <Shield className="mr-2 h-4 w-4" /> Admin Login
          </Button>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-white">
            Unstructured to Structured Data Demo
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-tecorb-purple to-tecorb-blue mx-auto mb-6"></div>
          <p className="text-lg text-zinc-200 max-w-3xl mx-auto">
            Experience our AI-powered unstructured to structured data system
            that uses RAG technology and LLaMA 3.2 to provide intelligent
            responses based on your document knowledge base.
          </p>
        </div>

        {children}
      </div>
    </div>
  );
};

export default RagsLayout;

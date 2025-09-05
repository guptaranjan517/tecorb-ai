"use client";
import { Button } from "components/ui/button";
import { useRouter } from "next/navigation";

const CTASection = () => {
  const { push } = useRouter();
  return (
    <section className="text-center bg-zinc-800/30 rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-4 text-white">
        Ready to Implement This Solution?
      </h2>
      <p className="text-zinc-300 mb-6 max-w-2xl mx-auto">
        Transform your customer support with our AI-powered RAGs chatbot. Get
        intelligent, document-based responses that improve over time.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          className="bg-tecorb-purple hover:bg-tecorb-purple/90"
          size="lg"
        >
          Request Quote - $1,500
        </Button>
        <Button
          variant="outline"
          className="border-tecorb-purple text-tecorb-purple"
          size="lg"
        >
          Schedule Demo
        </Button>
        <Button
          variant="ghost"
          className="text-tecorb-purple"
          onClick={() => push("/rags-chatbot")}
        >
          View Full Project Details
        </Button>
      </div>
    </section>
  );
};

export default CTASection;

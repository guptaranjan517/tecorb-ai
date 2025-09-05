import KeyFeaturesSection from "projects/rags-chatbot/components/KeyFeaturesSection";
import FlowSteps from "projects/rags-chatbot/components/FlowSteps";
import TechSpecification from "projects/rags-chatbot/components/TechSpecification";
import CTASection from "projects/rags-chatbot/components/CTASection";
import RagsLayout from "projects/rags-chatbot/components/RagsLayout";
import ChatSection from "projects/rags-chatbot/components/ChatSection";

const RagsChatbotDemo = () => {
  return (
    <RagsLayout>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Key Features - Left Side */}
        <KeyFeaturesSection />

        {/* Live Chat Demo - Right Side */}
        <ChatSection />
      </div>

      {/* Flow Steps */}
      <FlowSteps />

      {/* Technical Specifications */}
      <TechSpecification />

      {/* CTA Section */}
      <CTASection />
    </RagsLayout>
  );
};

export default RagsChatbotDemo;

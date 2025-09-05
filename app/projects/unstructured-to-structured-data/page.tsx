import KeyFeaturesSection from "projects/unstructured-to-structuredData/components/KeyFeaturesSection";
import FlowSteps from "projects/unstructured-to-structuredData/components/FlowSteps";
import TechSpecification from "projects/unstructured-to-structuredData/components/TechSpecification";
import CTASection from "projects/unstructured-to-structuredData/components/CTASection";
import UnstructuredLayout from "projects/unstructured-to-structuredData/components/UnstructuredLayout";
import ChatSection from "projects/unstructured-to-structuredData/components/ChatSection";

const UnstructuredToStructuredDataDemo = () => {
  return (
    <UnstructuredLayout>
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
    </UnstructuredLayout>
  );
};

export default UnstructuredToStructuredDataDemo;

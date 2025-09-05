import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";

const Heading = () => {
  return (
    <Fragment>
      <Link
        href="/projects"
        className="inline-flex items-center mb-6 text-tecorb-purple hover:text-tecorb-purple/80"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
      </Link>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          E-commerce Recommendation Engine Demo
        </h1>
        <div className="h-1 w-20 bg-gradient-to-r from-tecorb-purple to-tecorb-blue mx-auto mb-6"></div>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Experience our AI-powered recommendation system that delivers
          personalized product suggestions using advanced machine learning and
          reinforcement learning algorithms.
        </p>
      </div>
    </Fragment>
  );
};

export default Heading;

import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import {
  Bot,
  FileText,
  MessageSquare,
  Monitor,
  Settings,
  TrendingUp,
} from "lucide-react";

const TutorBasedRightSide = () => {
  return (
    <div>
      <Card className="shadow-lg border-none h-fit">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <Bot className="mr-2 h-5 w-5 text-tecorb-purple" />
            Key Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <FileText className="h-5 w-5 text-tecorb-purple" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium">RAG Knowledge Base</h3>
                <p className="text-gray-600">
                  Retrieval-Augmented Generation with 500+ documents, ensuring
                  grounded and accurate responses from course materials.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-tecorb-purple" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium">Model Context Protocol</h3>
                <p className="text-gray-600">
                  Maintains conversation state, memory, and context across
                  sessions for coherent multi-turn dialogues.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Monitor className="h-5 w-5 text-tecorb-purple" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium">Teacher Dashboard</h3>
                <p className="text-gray-600">
                  Real-time monitoring, manual chat takeover, and comprehensive
                  analytics for educator oversight.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-tecorb-purple" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium">Adaptive Learning</h3>
                <p className="text-gray-600">
                  RLHF-powered continuous improvement based on student feedback
                  and interaction patterns.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TutorBasedRightSide;

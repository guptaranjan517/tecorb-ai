import { Button } from "components/ui/button";
import TutorBasedChatSession from "./TutorBasedChatSession";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { MessageSquare } from "lucide-react";
import { TutorBasedResultProps } from "./types";

const TutorBasedResult = ({
  messageList,
  handleSendMessage,
  isLoading,
  message,
  setMessage,
  handleClear,
}: TutorBasedResultProps) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">AI Tutoring Session Results</h3>
        <Button
          onClick={handleClear}
          variant="outline"
          className="border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple/10"
        >
          New Session
        </Button>
      </div>
      {/* Chat Interface Demo */}
      <Card className="shadow-lg border-none">
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageSquare className="mr-2 h-5 w-5 text-tecorb-purple" />
            Live Chat Interface Demo
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* <div className="h-[300px] w-full bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <Bot className="h-12 w-12 mx-auto mb-2" />
              <p>Interactive AI tutor chat interface</p>
              <p className="text-sm">
                Real-time conversation with course-specific knowledge
              </p>
            </div>
          </div> */}
          <TutorBasedChatSession
            messages={messageList}
            handleSendMessage={handleSendMessage}
            isLoading={isLoading}
            message={message}
            setMessage={setMessage}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default TutorBasedResult;

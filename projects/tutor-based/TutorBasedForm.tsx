import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Label } from "components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "components/ui/select";
import { Settings, BookOpen, Users } from "lucide-react";
import { useState } from "react";
import { TutorInputs } from "./TutorBasedComponent";
import TutorBasedResult from "./TutorBasedResult";
import { Button } from "components/ui/button";
import {
  class10Subjects,
  class11Subjects,
  class12Subjects,
  gradeOptions,
  subjectOptions,
} from "shared/constants";
import { Textarea } from "components/ui/textarea";
import axios from "axios";
import { envConfig } from "config/envConfig";
import { toast } from "react-toastify";
import { Message } from "./types";

const TutorBasedForm = () => {
  const [inputs, setInputs] = useState<TutorInputs>({
    class: "",
    subject: "",
    query: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [gradeSubject, setGradeSubject] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState<Message[]>([]);

  const handleSubmit = async () => {
    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: message ? message : inputs.query,
      timestamp: new Date().toISOString(),
    };

    setIsLoading(true);

    if (!message && (!inputs.class || !inputs.subject || !inputs.query)) {
      setIsLoading(false);
      toast.error("Please fill all the fields", {
        toastId: "fill-all-fields",
      });
      return;
    }
    if (message && (!inputs.class || !inputs.subject)) {
      setIsLoading(false);
      toast.error("Please select grade and subject", {
        toastId: "select-grade-subject",
      });
      return;
    }
    try {
      const payload = {
        class_: inputs.class,
        subject: inputs.subject,
        query: message ? message : inputs.query,
      };

      const response = await axios.post(
        `${envConfig.apiUrlTutor}/search`,
        payload
      );
      console.log({ response });

      if (response.status === 200) {
        const assistantMessage: Message = {
          id: Date.now() + 1,
          role: "assistant",
          content: response.data.response, // Assuming the API returns the assistant's response directly
          timestamp: new Date().toISOString(),
        };

        setMessageList((prev) => [...prev, userMessage, assistantMessage]);
        setShowResults(true);
        setIsLoading(false);
        setInputs((prev) => ({ ...prev, query: "" })); // Clear the input after sending
        setMessage("");
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      toast.error("Something went wrong", {
        toastId: "something-went-wrong",
      });
    }
  };

  const handleGradeChange = (value: string) => {
    setInputs((prev) => ({ ...prev, class: value }));
    console.log(value);
    switch (value) {
      case "class10":
        setGradeSubject(class10Subjects);
        break;
      case "class11":
        setGradeSubject(class11Subjects);
        break;
      case "class12":
        setGradeSubject(class12Subjects);
        break;
      default:
        setGradeSubject(subjectOptions);
        break;
    }
  };

  const handleClear = () => {
    setInputs((prev) => ({ ...prev, query: "", class: "", subject: "" }));
    setMessage("");
    setMessageList([]);
    setShowResults(false);
  };

  return (
    <div className="w-full">
      {!showResults && (
        <Card className="shadow-lg border-none">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="mr-2 h-5 w-5 text-tecorb-purple" />
              Tutor Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Grade Level */}
            <div className="space-y-2">
              <Label className="flex items-center">
                <Users className="mr-2 h-4 w-4" />
                Grade Level
              </Label>
              <Select
                value={inputs.class}
                onValueChange={(value) => handleGradeChange(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  {gradeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* Subject Selection */}
            <div className="space-y-2">
              <Label className="flex items-center">
                <BookOpen className="mr-2 h-4 w-4" />
                Subject
              </Label>
              <Select
                value={inputs.subject}
                onValueChange={(value) =>
                  setInputs((prev) => ({ ...prev, subject: value }))
                }
                disabled={gradeSubject.length === 0 || inputs.class === ""}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {gradeSubject.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Document Types */}
            <div className="space-y-2">
              <Label>Query </Label>
              <div className="grid grid-cols-1 gap-2">
                <Textarea
                  placeholder="Enter your query"
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, query: e.target.value }))
                  }
                />
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-tecorb-purple hover:bg-tecorb-purple/90"
            >
              {isLoading
                ? "Initializing AI Tutor..."
                : "Start AI Tutoring Session"}
            </Button>
          </CardContent>
        </Card>
      )}
      {showResults && (
        <TutorBasedResult
          messageList={messageList}
          handleSendMessage={handleSubmit}
          isLoading={isLoading}
          message={message}
          setMessage={setMessage}
          handleClear={handleClear}
        />
      )}
    </div>
  );
};
export default TutorBasedForm;

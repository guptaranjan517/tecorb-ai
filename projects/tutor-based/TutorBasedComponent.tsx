"use client";
import TutorBasedLayout from "./TutorBasedLayout";
import TutorBasedForm from "./TutorBasedForm";
import TutorBasedRightSide from "./TutorBasedRightSide";

export interface TutorInputs {
  class: string;
  subject: string;
  query: string;
}

export interface TutorResults {
  sessionId: string;
  responseAccuracy: number;
  studentSatisfaction: number;
  documentsProcessed: number;
  averageResponseTime: number;
  conversationsHandled: number;
}

export interface SystemMetrics {
  totalStudents: number;
  avgSessionDuration: number;
  knowledgeBaseSize: number;
  teacherInterventions: number;
}

const TutorBasedApplicationProject = () => {
  return (
    <TutorBasedLayout>
      <div className="flex gap-8 mb-12">
        <TutorBasedRightSide />
        <TutorBasedForm />
      </div>
    </TutorBasedLayout>
  );
};

export default TutorBasedApplicationProject;

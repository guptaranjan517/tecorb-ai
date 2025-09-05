
import React from 'react';
import { BookOpen, Brain, Share2, ThumbsUp } from 'lucide-react';

const WorkflowSection = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-violet-800">How It Works</h2>
      <p className="mb-8 text-gray-600">
        Our system leverages the power of Retrieval-Augmented Generation (RAG) to combine efficient document 
        retrieval with state-of-the-art language generation:
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative">
          <div className="absolute top-0 right-0 w-12 h-12 -mt-2 -mr-2 rounded-full bg-violet-800 text-white flex items-center justify-center font-bold text-xl">
            1
          </div>
          <div className="border rounded-lg p-6 bg-gradient-to-b from-violet-50 to-white h-full">
            <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center mb-4">
              <BookOpen className="h-8 w-8 text-violet-800" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Document Indexing</h3>
            <p className="text-gray-600">
              PDFs are parsed and converted into retrievable knowledge chunks using semantic vectorization.
            </p>
          </div>
          {/* Right arrow for desktop */}
          <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
            <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-violet-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute top-0 right-0 w-12 h-12 -mt-2 -mr-2 rounded-full bg-violet-800 text-white flex items-center justify-center font-bold text-xl">
            2
          </div>
          <div className="border rounded-lg p-6 bg-gradient-to-b from-violet-50 to-white h-full">
            <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center mb-4">
              <Brain className="h-8 w-8 text-violet-800" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Query Processing</h3>
            <p className="text-gray-600">
              LLaMA 3.2 interprets visitor queries with deep contextual understanding.
            </p>
          </div>
          {/* Right arrow for desktop */}
          <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
            <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-violet-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute top-0 right-0 w-12 h-12 -mt-2 -mr-2 rounded-full bg-violet-800 text-white flex items-center justify-center font-bold text-xl">
            3
          </div>
          <div className="border rounded-lg p-6 bg-gradient-to-b from-violet-50 to-white h-full">
            <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center mb-4">
              <Share2 className="h-8 w-8 text-violet-800" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Retrieval and Generation</h3>
            <p className="text-gray-600">
              Using high-speed Groq accelerators, MCP retrieves the most relevant document chunks, then LLaMA 3.2 generates natural-language responses.
            </p>
          </div>
          {/* Right arrow for desktop */}
          <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
            <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-violet-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute top-0 right-0 w-12 h-12 -mt-2 -mr-2 rounded-full bg-violet-800 text-white flex items-center justify-center font-bold text-xl">
            4
          </div>
          <div className="border rounded-lg p-6 bg-gradient-to-b from-violet-50 to-white h-full">
            <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center mb-4">
              <ThumbsUp className="h-8 w-8 text-violet-800" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Learning from Feedback</h3>
            <p className="text-gray-600">
              A reinforcement learning loop fine-tunes the model using feedback collected from user interactions, improving chat quality over time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowSection;

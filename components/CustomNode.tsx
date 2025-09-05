"use client";
import React, { useState } from "react";
import { Handle, Position, NodeProps, useReactFlow } from "@xyflow/react";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "./ui/alert-dialog";

// type CustomNodeData = {
//   label?: string;
//   description?: string;
//   context?: {
//     response?: string | object;
//     summary?: string | object;
//     [key: string]: any;
//   };
//   [key: string]: any;
// };

const CustomNode: React.FC<NodeProps<any>> = ({ id, data }) => {
  const { deleteElements } = useReactFlow();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onDelete = () => {
    deleteElements({ nodes: [{ id }] });
  };

  const showResponse = () => {
    setIsModalOpen(true);
  };

  const closeResponse = () => {
    setIsModalOpen(false);
  };

  const fieldsToRender = [
    { key: "response", label: "Response" },
    { key: "summary", label: "Summary" },
    { key: "subject", label: "Subject" },
    { key: "body", label: "Body" },
    { key: "phone", label: "Phone" },
    { key: "to_email", label: "To Email" },
    { key: "email_status", label: "Email Status" },
    { key: "sms_status", label: "SMS Status" },
  ];

  const parseStructuredResponse = (text) => {
    const lines = text
      .replace(/\*\*/g, "**") // Normalize spacing
      .split(/(?=\*\*|\*|\+)/) // Split before ** or * or +
      .map((line) => line.trim());

    const elements = [];
    let listItems = [];

    lines.forEach((line, index) => {
      if (line.startsWith("**")) {
        const content = line.replace(/\*\*/g, "").trim();
        // Flush previous list items
        if (listItems.length > 0) {
          elements.push(<ul key={`ul-${index}`}>{listItems}</ul>);
          listItems = [];
        }
        elements.push(
          <h3 key={`h3-${index}`} style={{ marginTop: "1rem" }}>
            {content}
          </h3>
        );
      } else if (line.startsWith("*")) {
        const content = line.replace(/\*/g, "").trim();
        if (listItems.length > 0) {
          elements.push(<ul key={`ul-${index}`}>{listItems}</ul>);
          listItems = [];
        }
        elements.push(
          <h4 key={`h4-${index}`} style={{ marginTop: "0.75rem" }}>
            {content}
          </h4>
        );
      } else if (line.startsWith("+")) {
        const content = line.replace("+", "").trim();
        listItems.push(<li key={`li-${index}`}>{content}</li>);
      } else if (line) {
        // Raw text line
        if (listItems.length > 0) {
          elements.push(<ul key={`ul-${index}`}>{listItems}</ul>);
          listItems = [];
        }
        elements.push(
          <p key={`p-${index}`} style={{ marginBottom: "0.5rem" }}>
            {line}
          </p>
        );
      }
    });

    // Flush any remaining list items
    if (listItems.length > 0) {
      elements.push(<ul key={`ul-last`}>{listItems}</ul>);
    }

    return elements;
  };

  return (
    <div className="bg-indigo-500 text-white border-2 border-gray-400 rounded-lg w-[160px] text-xs p-1 relative">
      <Handle type="target" position={Position.Left} className="!bg-gray-400" />
      {id !== "1" && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="absolute top-[-10px] right-[-10px] cursor-pointer text-white bg-slate-700 hover:bg-slate-600 rounded-full w-4 h-4 flex items-center justify-center"
        >
          <X size={4} />
        </Button>
      )}

      {id !== "1" && (data.context.response || data.context.summary) && (
        <div
          onClick={showResponse}
          className="absolute top-[-10px] right-[20px] cursor-pointer text-white bg-slate-700 hover:bg-slate-600 rounded-full w-fit h-4 px-1 flex items-center justify-center"
        >
          <span className="text-[8px]">Response</span>
        </div>
      )}
      <div>
        <strong className="font-bold text-[10px]">
          {data.label as string}
        </strong>
      </div>
      <div className="text-gray-200 text-[8px]">
        {data.description as string}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-gray-400"
      />
      <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Response</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="whitespace-pre-wrap max-h-[calc(100vh-300px)] overflow-y-auto max-w-[465px] overflow-x-auto">
                {data.context && data.context.response ? (
                  typeof data.context.response === "string" ? (
                    parseStructuredResponse(data.context.response)
                  ) : (
                    <pre>{JSON.stringify(data.context.response, null, 2)}</pre>
                  )
                ) : (
                  ""
                )}

                {data.context && data.context.summary ? (
                  typeof data.context.summary === "string" ? (
                    parseStructuredResponse(data.context.summary)
                  ) : (
                    <pre>{JSON.stringify(data.context.summary, null, 2)}</pre>
                  )
                ) : (
                  ""
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={closeResponse}>Close</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CustomNode;

import React from "react";
import { Node } from "@xyflow/react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface NodeContext {
  query?: string;
  to_email?: string;
  subject?: string;
  body?: string;
  url?: string;
  meta?: {
    sheet_url?: string;
    doc_id?: string;
    // url?: string;
  };
}

interface NodeData {
  type: string;
  context?: NodeContext;
  [key: string]: unknown;
}

interface RenderNodeFormProps {
  node: any & { data: NodeData };
  onNodeChange: (field: string, value: string, isMeta: boolean) => void;
}

const RenderNodeForm: React.FC<RenderNodeFormProps> = ({
  node,
  onNodeChange,
}) => {
  const renderForm = () => {
    const { data } = node;
    switch (data.type) {
      case "retriever":
      case "summary":
      case "main":
        return (
          <div>
            <Label htmlFor="query">Query</Label>
            <Input
              id="query"
              value={data.context?.query || ""}
              onChange={(e) => onNodeChange("query", e.target.value, false)}
              className="mt-1 bg-gray-700 border-gray-600 text-white"
            />
          </div>
        );
      case "email":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="to_email">To Email</Label>
              <Input
                id="to_email"
                value={data.context?.to_email || ""}
                onChange={(e) =>
                  onNodeChange("to_email", e.target.value, false)
                }
                className="mt-1 bg-gray-700 border-gray-600 text-white"
              />
            </div>
            <div className="">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={data.context?.subject || ""}
                onChange={(e) => onNodeChange("subject", e.target.value, false)}
                className=" mt-1 bg-gray-700 border-gray-600 text-white"
              />
            </div>
            <div className="">
              <Label htmlFor="body">Body</Label>
              <Input
                id="body"
                value={data.context?.body || ""}
                onChange={(e) => onNodeChange("body", e.target.value, false)}
                className=" mt-1 bg-gray-700 border-gray-600 text-white"
              />
            </div>
          </div>
        );
      case "google_sheets":
        return (
          <div>
            <Label htmlFor="sheet_url">Sheet URL</Label>
            <Input
              id="sheet_url"
              value={data.context?.meta?.sheet_url || ""}
              onChange={(e) => onNodeChange("sheet_url", e.target.value, true)}
              className="mt-1 bg-gray-700 border-gray-600 text-white"
            />
          </div>
        );
      case "google_docs":
        return (
          <div>
            <Label htmlFor="doc_id">Document ID</Label>
            <Input
              id="doc_id"
              value={data.context?.meta?.doc_id || ""}
              onChange={(e) => onNodeChange("doc_id", e.target.value, true)}
              className="mt-1 bg-gray-700 border-gray-600 text-white"
            />
          </div>
        );
      case "create_kb":
        return (
          <div>
            <Label htmlFor="doc_id">Document Url</Label>
            <Input
              id="doc_id"
              value={data.context?.url || ""}
              onChange={(e) => onNodeChange("url", e.target.value, false)}
              className="mt-1 bg-gray-700 border-gray-600 text-white"
            />
          </div>
        );
      case "default":
        return <p>This is the starting node and is not configurable.</p>;
      default:
        return <p>This node is not configurable.</p>;
    }
  };

  return <div className="space-y-4">{renderForm()}</div>;
};

export default RenderNodeForm;

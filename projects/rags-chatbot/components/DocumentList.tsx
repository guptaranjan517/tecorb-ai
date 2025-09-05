import { useState } from "react";
import { FileText, Trash2, Upload, Filter } from "lucide-react";
import { Button } from "components/ui/button";
import { Document } from "../types";
import { toast } from "sonner";

// Mock documents data
const mockDocuments: Document[] = [
  {
    id: "1",
    name: "Product Manual.pdf",
    description: "Complete user guide for our flagship product",
    uploadDate: new Date("2023-05-15"),
    size: "4.2 MB",
    category: "Manual",
  },
  {
    id: "2",
    name: "Technical Specifications.pdf",
    description: "Detailed specs and requirements document",
    uploadDate: new Date("2023-06-22"),
    size: "2.8 MB",
    category: "Technical",
  },
  {
    id: "3",
    name: "Troubleshooting Guide.pdf",
    description: "Common issues and their solutions",
    uploadDate: new Date("2023-07-10"),
    size: "3.5 MB",
    category: "Support",
  },
];

interface DocumentListProps {
  className?: string;
}

const DocumentList = ({ className }: DocumentListProps) => {
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);
  const [filter, setFilter] = useState<string>("all");

  const filteredDocuments =
    filter === "all"
      ? documents
      : documents.filter(
          (doc) => doc.category?.toLowerCase() === filter.toLowerCase()
        );

  const handleDelete = (id: string) => {
    setDocuments(documents.filter((doc) => doc.id !== id));
    toast.success("Document deleted successfully");
  };

  const handleUpload = () => {
    toast.info("Document upload functionality would be implemented here");
    // In a real implementation, this would open a file picker and handle the upload
  };

  return (
    <div className={className}>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold">Knowledge Base Documents</h2>
        <Button
          onClick={handleUpload}
          className="bg-tecorb-purple hover:bg-tecorb-purple/90"
        >
          <Upload className="mr-2 h-4 w-4" /> Upload PDF
        </Button>
      </div>

      <div className="mb-4 flex items-center">
        <Filter className="mr-2 h-4 w-4 text-gray-500" />
        <span className="text-sm font-medium mr-3">Filter:</span>
        <div className="flex space-x-2">
          {["all", "manual", "technical", "support"].map((category) => (
            <Button
              key={category}
              variant={filter === category ? "secondary" : "outline"}
              className="text-sm"
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <div className="border rounded-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Size
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredDocuments.map((doc) => (
              <tr key={doc.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-tecorb-purple mr-2" />
                    <div className="text-sm font-medium text-gray-900">
                      {doc.name}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {doc.description}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {doc.category}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {doc.size}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {doc.uploadDate.toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(doc.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentList;


export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface Document {
  id: string;
  name: string;
  description: string;
  uploadDate: Date;
  size: string;
  category?: string; // Add category property
}

export interface DocumentChunk {
  id: string;
  documentId: string;
  text: string;
  embedding: number[];
}

export interface TutorBasedResultProps {
  messageList: Message[];
  handleSendMessage: () => void;
  isLoading: boolean;
  message: string;
  setMessage: (message: string) => void;
  handleClear: () => void;
}

export interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

// pages/index.tsx
import ChatBot from "@/components/Chat";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";


const ChatPage: React.FC = () => {
  return (
    <ProtectedRoute>
        <div className="sticky top-0 z-50">
          <Navbar />
        </div>
      <ChatBot />
    </ProtectedRoute>
  );
};

export default ChatPage;
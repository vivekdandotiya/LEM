import type { Metadata } from 'next';
import { ChatbotAdminDashboard } from '@/components/admin/ChatbotAdminDashboard';

export const metadata: Metadata = {
  title: 'EDGE AI Console | LeadEdge Marketing Agency',
  description: 'Manage EDGE AI knowledge, analytics, conversations, and leads.',
  robots: { index: false, follow: false },
};

export default function AdminChatbotPage() {
  return <ChatbotAdminDashboard />;
}

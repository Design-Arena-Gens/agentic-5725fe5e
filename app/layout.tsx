import './globals.css';
import type { Metadata } from 'next';

const title = 'Lead Assignment Workflow | N8N + Google Sheets + WhatsApp';
const description =
  'Interactive guide and ready-to-use n8n workflow for assigning leads to team members based on location, syncing with Google Sheets, and enabling two-way WhatsApp communication.';

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL('https://agentic-5725fe5e.vercel.app'),
  openGraph: {
    title,
    description,
    url: 'https://agentic-5725fe5e.vercel.app',
    siteName: 'Lead Assignment Workflow',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}

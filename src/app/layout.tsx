import './globals.css';
import { Navbar } from "@/components/Navbar";
export const metadata = { title: "SimpleTrack", description: "Simplicity in Every Task" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="bg-gray-950 text-gray-100 min-h-screen"><Navbar />{children}</body></html>);
}
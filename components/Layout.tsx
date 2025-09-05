import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import VideoBackground from "./VideoBackground";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-tecorb-dark-bg text-slate-100 relative overflow-hidden">
      <VideoBackground />
      <div className="absolute inset-0 bg-circuit-pattern opacity-[0.05] pointer-events-none z-10"></div>
      <Navbar />
      <main className="flex-grow relative z-20">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
